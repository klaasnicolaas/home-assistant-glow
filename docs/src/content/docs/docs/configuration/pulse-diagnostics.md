---
title: "Pulse diagnostics"
description: "Check whether Glow counts every flash of your meter."
sidebar:
  order: 1
---

Readings look too high or too low? Count the flashes yourself and compare. That tells you whether to look at the sensor or at a setting.

## Turn on the counter

You need version 6.0.0 or newer. The counter is off by default.

1. Open [Settings > Devices & services > ESPHome](https://my.home-assistant.io/redirect/integration/?domain=esphome) and select your Glow.
2. Select the link with the number of disabled entities.
3. Select **Pulses since boot**, then **Settings** in the top-right corner.
4. Turn on **Enabled** and select **Update**. It can take a moment to appear.

## Compare the counts

For a quick check, look at **Measurement status**. **Measuring** means Glow is receiving pulses. To check for missed or extra pulses, open [sensor placement](/setup/#pulses), select **Compare flash and pulse counts** and enter the two counter readings and the number of flashes. You can also compare them yourself.

1. Write down the value of **Pulses since boot**.
2. Count at least 10 flashes on your meter.
3. Wait five seconds, because the counter updates every five seconds. Keep counting if the meter flashes.
4. Look at the counter again. The difference should match your count.

From 420 to 430, for example, is 10 pulses. If the counts differ by one, try again. A flash can fall just before or after your count.

To convert accepted pulses to kWh, divide by the [pulse rate](/docs/configuration/pulse-rate/) set on Glow. At 1000 imp/kWh, 10 pulses represent 0.010 kWh. Changing the rate changes the conversion, but it cannot fix a missed or extra pulse.

:::tip
Does the light flash too fast to count? Switch off something big, such as the oven or the car charger.
:::

## What the result means

| You see | Do this |
| --- | --- |
| The counts match, but the energy is wrong | Check the [pulse rate](/docs/configuration/pulse-rate/). |
| Glow counts too few | Move the sensor right over the light and make sure it cannot shift. Did you raise the [internal filter](/docs/configuration/internal-filter/)? Go back to the old value. |
| Glow counts too many | Keep daylight and other lights away from the sensor. If that is not enough, see [Impossible power spikes](/faq/ghost-pulses/). |
| Glow counts nothing | See [Glow does not see any pulses](/faq/wrong-soldered-diode/). |
| The light does not flash either | You may be using very little. At 1000 imp/kWh and 50 W, there is one flash every 72 seconds. |

## Other counters

You can turn these on in the same way.

| Entity | What it shows |
| --- | --- |
| Pulses in last minute | Pulses in the past 60 seconds |
| Last pulse | When Glow saw the latest pulse, in UTC |
| Average pulse interval | Seconds between pulses. Unknown after five minutes without a pulse. |

They only include pulses that passed the internal filter. **Pulses since boot** starts at zero after a restart.

## Ask for help

Still puzzled? Ask in the [discussions on GitHub](https://github.com/klaasnicolaas/home-assistant-glow/discussions) and include:

- your board, and the firmware version
- the brand and type of your meter, and its imp/kWh
- the value of the internal filter
- how many flashes you counted, and how many Glow counted
