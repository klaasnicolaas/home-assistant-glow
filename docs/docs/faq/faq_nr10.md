---
id: ghost_pulses
title: Unrealistic power spikes (ghost pulses)
description: What to do when you see unrealistic power spikes caused by ghost pulse detections
---

Linked issue: [#983][issue_983]

If you see sudden unrealistic power spikes (e.g. 1000 kW) in Home Assistant, this is likely caused by **ghost pulses**, which are false detections triggered by electrical noise or reflections near your meter's LED.

## Check pulse detection

In Home Assistant, open **Settings > Devices & services > ESPHome**, select your Glow device and open the disabled entities. Select the diagnostic entity you need, open its settings and enable it. All four are disabled by default. Glow checks for changes every five seconds, so allow one update after the last flash.

| Diagnostic | What it shows |
| --- | --- |
| Last pulse | UTC time when Glow processed the latest accepted pulse. It stays unknown until a pulse arrives with a synchronized clock. |
| Average pulse interval | Seconds per pulse for the latest ESPHome measurement. When several pulses arrive in one batch, ESPHome averages their spacing. It needs two separate readings and becomes unknown after five minutes of inactivity. |
| Pulses in last minute | Number of accepted pulses in the last 60 one-second samples. It falls to zero after a quiet minute. |
| Pulses since boot | Count since the last restart, displayed as text. Adjusting Total Energy leaves this count unchanged. |

Compare **Pulses since boot** before and after a known number of meter flashes. Compare the difference rather than the absolute count. At very high counts (above 16,777,216), ESPHome's raw counter can report several pulses together because it uses floating-point values.

- If the meter LED is dark, a quiet minute can be normal, for example during solar production.
- If the meter flashes more often than Glow counts, check alignment and whether the filter is too high.
- If Glow counts extra pulses, check for stray light and reflections from nearby LEDs. These diagnostics only show accepted pulses. They cannot tell how many signals the filter rejected.

When reporting an issue, include the board and firmware version, imp/kWh, filter setting, observed flashes, count difference and observation duration.

## What to do?

Increase the **Internal Filter** value on your device. In the default EDGE mode, Glow ignores rising edges that follow the previous accepted edge too closely.

You can adjust this in Home Assistant via the device configuration page, or via the built-in web interface. See the [Internal Filter](/docs/configuration/internal_filter) configuration page for step-by-step instructions.

A value between **1000 µs** (1 ms) and **10000 µs** (10 ms) is a good starting point for most setups.

## Related topics

- [Adjusting the Internal Filter](/docs/configuration/internal_filter)
- [Customizing the Firmware](/docs/advanced/firmware_changes)

[issue_983]: https://github.com/klaasnicolaas/home-assistant-glow/issues/983
