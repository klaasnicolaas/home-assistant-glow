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
from glow import connect

FIXTURES = Path(__file__).parent / "fixtures"
PROGRAM = FIXTURES / ".esphome/build/glow-test/.pioenvs/glow-test/program"


@pytest.fixture(scope="session")
def firmware(unused_tcp_port_factory):
    port = unused_tcp_port_factory()
    key = base64.b64encode(secrets.token_bytes(32)).decode()
    subprocess.run(
        [sys.executable, "-m", "esphome", "compile", "glow.yaml"],
        cwd=FIXTURES,
        env={
            **os.environ,
            "GLOW_PORT": str(port),
            "GLOW_KEY": key,
            "ESPHOME_NOGITIGNORE": "true",
        },
        check=True,
    )
    return port, key


@pytest.fixture
def boot(firmware, tmp_path):
    """Only boots in the same test share an ESPHome preferences directory."""
    port, key = firmware

    @asynccontextmanager
    async def start():
        process = await asyncio.create_subprocess_exec(
            PROGRAM, env={**os.environ, "ESPHOME_PREFDIR": str(tmp_path)}
        )
        try:
            async with connect(process, port, key) as device:
                yield device
        finally:
            if process.returncode is None:
                process.kill()
            await process.wait()

    return start


@pytest_asyncio.fixture
async def glow(boot):
    async with boot() as device:
        yield device
