---
title: "Pulse rate"
description: "Tell Glow how many times your meter flashes for each kilowatt-hour."
sidebar:
  order: 1
---

Glow counts flashes. The pulse rate tells it how much energy one flash stands for. Look for the number next to **imp/kWh** on your meter.

| On your meter | One flash is |
| --- | --- |
| 500 imp/kWh | 2 Wh |
| 1000 imp/kWh | 1 Wh |
| 2000 imp/kWh | 0.5 Wh |
| 10000 imp/kWh | 0.1 Wh |

Glow uses `1000` until you change it.

## In Home Assistant

1. Open [Settings > Devices & services > ESPHome](https://my.home-assistant.io/redirect/integration/?domain=esphome) and select your Glow.
2. Enter the number at **Pulse rate**.

## On Glow's own web page

1. Open Glow's IP address in your browser. You can find it on the device page in Home Assistant, at **IP Address**.
2. Enter the number at **Pulse rate**.

## What changes

The new rate applies from the next flash. Energy that Glow has already counted stays as it is. If the total is now wrong, [set it to match your meter](/docs/configuration/energy-dashboard/#match-the-total-to-your-meter).

You can enter a rate from 10 to 10000, in steps of 10.
