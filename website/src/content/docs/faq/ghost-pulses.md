---
title: "Unrealistic power spikes (ghost pulses)"
description: "What to do when you see unrealistic power spikes caused by ghost pulse detections"
sidebar:
  order: 10
---

Linked issue: [#983][issue_983]

If you see sudden unrealistic power spikes (e.g. 1000 kW) in Home Assistant, this is likely caused by **ghost pulses**, which are false detections triggered by electrical noise or reflections near your meter's LED.

## Check pulse detection

Use [Pulse diagnostics](/docs/configuration/pulse-diagnostics/) to compare **Pulses since boot** with the flashes on your meter. If Glow counts extra pulses, shield the sensor from stray light and nearby status LEDs, then check again.

## What to do?

If Glow still counts extra pulses, gradually increase the **Internal Filter** value and repeat the comparison after each change. A filter set too high can cause Glow to miss real pulses.

You can adjust this in Home Assistant via the device configuration page, or via the built-in web interface. See the [Internal Filter](/docs/configuration/internal-filter/) configuration page for step-by-step instructions.

A value between **1000 µs** (1 ms) and **10000 µs** (10 ms) is a good starting point for most setups.

## Related topics

- [Adjusting the Internal Filter](/docs/configuration/internal-filter/)
- [Customizing the Firmware](/docs/advanced/firmware-changes/)

[issue_983]: https://github.com/klaasnicolaas/home-assistant-glow/issues/983
