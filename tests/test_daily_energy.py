"""Check pulse accounting across idle periods and clock changes."""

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
