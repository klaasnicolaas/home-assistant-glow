"""Check published Daily Energy and Total Energy across meter events."""

import asyncio
import math

import pytest

pytestmark = pytest.mark.asyncio


async def test_batch(glow):
    await glow.set_clock()
    await glow.pulses(250)
    await glow.energy(daily=0.250, total=0.250)


async def test_resume_after_idle_timeout(glow):
    await glow.set_clock()
    await glow.pulses(250)
    await glow.energy(daily=0.250, total=0.250)
    await glow.expect({"Power Consumption": 0})
    await glow.set_clock(8 * 3600)
    await glow.pulses(1)
    await glow.energy(daily=0.251, total=0.251)


async def test_midnight_without_pulses(glow):
    await glow.set_clock(86399)
    await glow.pulses(10)
    await glow.energy(daily=0.010, total=0.010)
    await glow.set_clock(86400)
    await glow.energy(daily=0, total=0.010)
    await glow.pulses(1)
    await glow.energy(daily=0.001, total=0.011)


async def test_clock_sync(glow):
    await glow.pulses(10)
    await glow.energy(daily=math.nan, total=0.010)
    await glow.set_clock()
    await glow.energy(daily=0.010, total=0.010)


async def test_manual_adjustment(glow):
    await glow.set_clock()
    await glow.pulses(10)
    await glow.energy(daily=0.010, total=0.010)
    await glow.set_number("Reset Value - Total Energy kWh", 5)
    glow.press("Reset - Total Energy")
    await glow.energy(daily=0.010, total=5)
    await glow.pulses(1)
    await glow.energy(daily=0.011, total=5.001)


@pytest.mark.parametrize(("rate", "expected"), [(500, 0.050), (2000, 0.020)])
async def test_rate_change(glow, rate, expected):
    await glow.set_clock()
    await glow.pulses(10)
    await glow.energy(daily=0.010, total=0.010)
    await glow.set_number("Pulse rate", rate)
    await glow.pulses(20)
    await glow.energy(daily=expected, total=expected)


async def test_restart(boot):
    async with boot() as glow:
        await glow.set_clock()
        await glow.set_number("Reset Value - Total Energy kWh", 5)
        glow.press("Reset - Total Energy")
        await glow.energy(daily=0, total=5)
        await glow.set_number("Pulse rate", 2000)
        await glow.pulses(20)
        await glow.energy(daily=0.010, total=5.010)
        glow.press("Restart")
        async with asyncio.timeout(10):
            assert await glow.process.wait() == 0

    async with boot() as glow:
        await glow.expect({"Total Energy": 5.010, "Pulse rate": 2000})
        await glow.set_clock()
        await glow.energy(daily=0.010, total=5.010)
        await glow.pulses(1)
        await glow.energy(daily=0.0105, total=5.0105)
