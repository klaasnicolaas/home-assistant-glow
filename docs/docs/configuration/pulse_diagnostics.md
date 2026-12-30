---
id: pulse_diagnostics
title: Pulse diagnostics
description: Compare the flashes on your electricity meter with the pulses Glow counts and troubleshoot missing or extra pulses.
---

# Check whether Glow counts your meter flashes

Start with **Pulses since boot**. Compare the change in this count with the flashes on your meter's energy LED. This lets you check sensor placement before changing the filter.

## Enable diagnostics in Home Assistant

All four diagnostic entities are disabled by default. You can enable just the ones you need.

1. Open [Settings > Devices & services > ESPHome](https://my.home-assistant.io/redirect/integration/?domain=esphome) and select your Glow device.
2. Select the link showing the number of disabled entities.
3. Select **Pulses since boot** and open its settings in the top-right corner.
4. Turn on **Enabled** and select **Update**.

Glow checks for changes every five seconds. The readings cover pulses that passed the filter. They cannot tell you how many signals the filter rejected.

| Entity | Reading | What to expect |
| --- | --- | --- |
| Pulses since boot | Pulse count, shown as text | Starts at zero after a restart. Adjusting **Total Energy** leaves the count unchanged. |
| Pulses in last minute | Pulse count | Covers the last 60 one-second samples. After a quiet minute it falls to zero on the next update. |
| Last pulse | UTC date and time | Shows when Glow processed the latest accepted pulse. It stays unknown until a pulse arrives after clock synchronization. |
| Average pulse interval | Seconds per pulse | Uses the latest measurement. If ESPHome processes several pulses together, it averages their spacing. It needs two separate readings and becomes unknown after five minutes without pulses. |

## Compare the counts

1. Note the value of **Pulses since boot** and start counting flashes on the meter LED marked **imp/kWh**.
2. Watch for at least 10 flashes. Allow five seconds for the display to catch up and include any additional flashes you see during that time.
3. Subtract the starting value from the new reading. For example, a change from 420 to 430 means Glow counted 10 pulses.

If flashes arrive faster than the display updates, compare several longer periods before adjusting anything. A flash close to the start or end can fall outside the displayed count. Above 16,777,216 pulses, ESPHome's floating-point counter can also group consecutive pulses into one update.

## Interpret the result

- **The LED is quiet and the count stays the same.** At 1000 imp/kWh, a steady grid draw of 50 W produces one flash every 72 seconds. A full minute with zero pulses can be normal. Solar production can also pause import pulses.
- **The LED flashes but Glow counts fewer pulses.** Center the sensor over the energy LED and check that it stays in place. If you recently increased the [Internal Filter](/docs/configuration/internal_filter), try the previous setting and repeat the comparison.
- **Glow counts more pulses than you see.** Shield the sensor from stray light and reflections from nearby LEDs. See [Unrealistic power spikes](/docs/faq/ghost_pulses) if the extra counts continue.
- **The counts match but the energy reading looks wrong.** Check the [Pulse Rate](/docs/configuration/pulse_rate) against the meter label. At 1000 imp/kWh, 10 pulses add 0.010 kWh.

## Report a problem

Include the board, firmware variant and version, meter model, imp/kWh, filter setting in µs, observation duration, number of visible flashes, and starting and ending counts. Mention any restart during the test.
