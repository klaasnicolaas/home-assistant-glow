---
title: "Internal filter"
description: "Stop Glow from counting flashes that are not there."
sidebar:
  order: 2
---

Electrical noise or a reflection can look like an extra flash. The internal filter blocks those: after each pulse, Glow ignores new pulses for a very short time. By default that is `1000` µs, one thousandth of a second.

Change it only if Glow counts too much. First [compare the counts](/docs/configuration/pulse-diagnostics/) and shield the sensor from other light.

## Change the filter

1. Open [Settings > Devices & services > ESPHome](https://my.home-assistant.io/redirect/integration/?domain=esphome) and select your Glow.
2. Under **Configuration**, find **Internal Filter**.
3. Enter a higher value, such as `5000`, and compare the counts again.
4. Still too many? Try `10000`.

You can also change it on Glow's own web page, at its IP address.

## How high can it go?

For a home, `10000` µs (10 ms) is safe. Even a meter with 10000 imp/kWh and a load of 17 kW leaves 21 ms between flashes.

A higher value can hide real flashes, and your readings become too low. Reading an [S0 port](/docs/advanced/s0-port/) is the exception. There, `50000` µs works well.

:::note[Your own ESPHome configuration]
Setting `internal_filter` in YAML has no effect. Glow applies the value of the **Internal Filter** entity when it starts.
:::
