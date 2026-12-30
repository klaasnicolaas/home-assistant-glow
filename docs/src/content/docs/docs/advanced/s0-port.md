---
title: "Use an S0 port"
description: "Connect Glow to the S0 pulse output of a meter without a flashing light."
sidebar:
  order: 3
---

Some meters have no visible light, but two terminals marked **S0**. The meter briefly connects them for every pulse. Glow can count those pulses instead, without the photodiode sensor.

:::caution
Glow is designed for the light on a meter. Reading an S0 port works for some users, but it takes an extra resistor and a changed setting. If the terminals are behind a sealed or live part of your electrical cabinet, leave the connection to an electrician.
:::

## What you need

- An ESP32, ESP32-C3 or ESP8266 board
- A resistor between 4.7 kΩ and 10 kΩ
- Two wires to the S0 terminals

With a long cable, choose 4.7 kΩ. It is less sensitive to interference.

## Connect the wires

| From | ESP32 | ESP32-C3 | ESP8266 |
| --- | --- | --- | --- |
| S0+ | GPIO26 | GPIO10 | GPIO13 |
| S0- | GND | GND | GND |
| Resistor | between GPIO26 and 3V3 | between GPIO10 and 3V3 | between GPIO13 and 3V3 |

The meter can only pull the signal down. The resistor pulls it back up after each pulse.

:::danger
Only connect an S0 output that has no voltage of its own. The pins on the board can handle 3.3 V. An output that supplies 5 V or more can destroy the board.
:::

## Change two settings

1. Set the [pulse rate](/docs/configuration/pulse-rate/) to the number of S0 pulses per kWh. It is on the meter or in its manual, and can differ from the number for the light.
2. Set the [internal filter](/docs/configuration/internal-filter/) to `50000` µs. Glow then ignores a new pulse within 50 ms of the last one, which blocks much of the electrical noise.

You will not lose real pulses. The S0 standard (IEC 62053-31) asks for at least 30 ms on and 30 ms off, so real pulses are at least 60 ms apart.

## If something is wrong

- **Glow counts too much.** The cable picks up noise. Use a shorter cable or a 4.7 kΩ resistor, and check the filter.
- **Glow counts nothing.** Swap S0+ and S0- if they are reversed. Check that the resistor goes to 3V3 and not to GND.
- **The power is wrong by a fixed factor.** Check the pulse rate.
