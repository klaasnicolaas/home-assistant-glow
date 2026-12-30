"""Run an isolated Glow host for each test, using the native ESPHome API."""

import asyncio
import base64
import os
import secrets
import subprocess
import sys
from contextlib import asynccontextmanager
from pathlib import Path

import pytest
import pytest_asyncio
from aioesphomeapi import APIClient, SocketAPIError

HERE = Path(__file__).parent
PROGRAM = HERE / ".esphome/build/glow-test/.pioenvs/glow-test/program"


@pytest.fixture(scope="session")
def firmware(unused_tcp_port_factory):
    port = unused_tcp_port_factory()
    key = base64.b64encode(secrets.token_bytes(32)).decode()
    subprocess.run(
        [sys.executable, "-m", "esphome", "compile", "host.yaml"],
        cwd=HERE,
        env={**os.environ, "GLOW_PORT": str(port), "GLOW_KEY": key},
        check=True,
    )
    return port, key


class Glow:
    def __init__(self, client, entities, services, process):
        self.process = process
        self.client = client
        self.keys = {entity.name: entity.key for entity in entities}
        self.services = {service.name: service for service in services}
        self.states = {}
        self.changed = asyncio.Event()
        client.subscribe_states(self._update)

    def _update(self, state):
        self.states[state.key] = state.state
        self.changed.set()

    async def expect(self, readings):
        """Wait for one matching snapshot, reporting the last readings on timeout."""
        expected = pytest.approx(readings, abs=0.00001, nan_ok=True)
        try:
            async with asyncio.timeout(5):
                while True:
                    actual = {
                        name: self.states.get(self.keys[name]) for name in readings
                    }
                    if actual == expected:
                        return
                    self.changed.clear()
                    await self.changed.wait()
        except TimeoutError:
            pytest.fail(f"Expected {expected}, got {actual}", pytrace=False)

    async def energy(self, daily, total):
        await self.expect({"Daily Energy": daily, "Total Energy": total})

    async def set_clock(self, seconds=0):
        # Seconds after 2026-01-01 00:00 UTC. The clock starts unsynchronized.
        await self.client.execute_service(
            self.services["set_clock"], {"epoch_seconds": 1767225600 + seconds}
        )

    async def pulses(self, count):
        await self.client.execute_service(
            self.services["send_pulses"], {"count": count}
        )

    async def set_number(self, name, value):
        self.client.number_command(self.keys[name], value)
        await self.expect({name: value})

    def press(self, name):
        self.client.button_command(self.keys[name])


@pytest.fixture
def boot(firmware, tmp_path):
    """Only boots in the same test share an ESPHome preferences directory."""
    port, key = firmware

    @asynccontextmanager
    async def start():
        process = await asyncio.create_subprocess_exec(
            PROGRAM, env={**os.environ, "ESPHOME_PREFDIR": str(tmp_path)}
        )
        client = APIClient("127.0.0.1", port, noise_psk=key, provide_time=False)
        try:
            async with asyncio.timeout(10):
                while True:
                    if process.returncode is not None:
                        pytest.fail(f"Host exited with code {process.returncode}")
                    try:
                        await client.connect(login=True, log_errors=False)
                        break
                    except SocketAPIError:
                        await asyncio.sleep(0.05)
                entities, services = await client.list_entities_services()
            yield Glow(client, entities, services, process)
        finally:
            await client.disconnect(force=True)
            if process.returncode is None:
                process.kill()
            await process.wait()

    return start


@pytest_asyncio.fixture
async def glow(boot):
    async with boot() as device:
        yield device
