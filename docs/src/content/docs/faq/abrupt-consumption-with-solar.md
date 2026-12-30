---
title: "Readings are wrong with solar panels"
description: "Consumption seems high while the sun shines, or jumps after a period of zero."
sidebar:
  order: 3
---

## Glow reports use while you send power back

Many meters flash for every watt-hour that passes, in either direction. Glow only sees the flash. It cannot tell whether you take power from the grid or send it back, so it counts both as use.

To check yours, switch on a kettle while the sun shines. If **Power Consumption** goes down, your meter flashes for the power you send back.

There is no setting that solves this. If your meter has a [P1 port or another data connection](/docs/introduction/#will-it-work-with-my-meter), use that instead. It reports both directions separately.

## Daily Energy jumps after a period of zero

This happened in version 5.0.0 and older. Those versions calculated **Daily Energy** from the power, and got it wrong after a long time without flashes. Newer versions count the flashes themselves. [Update Glow](/docs/advanced/firmware-updates/) to solve it.

If you made [your own configuration](/docs/advanced/firmware-changes/) and added `method: left` to `sensor_total_daily_energy`, remove that line before you update. The option no longer exists, and ESPHome stops with an error.

Days that are already recorded do not change.
