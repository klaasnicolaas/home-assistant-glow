---
title: "Internal filter"
description: "Learn how to adjust the internal filter of your Home Assistant Glow device to reduce ghost detections."
sidebar:
  order: 2
---

The Glow uses a pulse meter to track energy usage. In some situations, electrical noise or reflections near the meter's LED can cause false pulse detections, also known as **ghost pulses**. These show up as unrealistic power spikes (e.g. 1000 kW) in Home Assistant.

In Glow's default EDGE mode, the filter sets the minimum time between accepted rising edges. At 1000 µs (1 ms), Glow ignores a rising edge that arrives less than 1 ms after the last accepted one.

Use [Pulse diagnostics](/docs/configuration/pulse-diagnostics/) to compare the count with your meter's flashes before changing this setting.

The Glow defaults to `1000` **µs** (1 ms). If you are experiencing ghost detections, try increasing this value gradually.

:::caution
Setting the internal filter too high can cause real pulses to be missed, especially at high power consumption or with meters that have a high imp/kWh rate. A value up to **10000 µs** (10 ms) is a good starting point for most residential setups.
:::

You can adjust the value in 2 ways:

### Option 1: Via the web interface

Open the web server by going to the IP address of your Home Assistant Glow, where you will find the line **Internal Filter** in the table, and you can adjust it on the right.

### Option 2: In Home Assistant

1. Go to the device overview page of the Home Assistant Glow, via [**Settings** > **Devices & Services** > **ESPHome**](https://my.home-assistant.io/redirect/integration/?domain=esphome).
2. Adjust the value for the entity **Internal Filter** under the configuration section.

:::note
Since the internal filter is now controlled at runtime via the **Internal Filter** entity, overriding `internal_filter` directly on the pulse meter sensor in your YAML configuration will no longer work. The entity value always takes precedence after boot. Use one of the two options above instead.
:::

## Useful resources

- [Glow Energy - FAQ page](/faq/)
- [ESPHome Pulse Meter documentation](https://esphome.io/components/sensor/pulse_meter.html)
