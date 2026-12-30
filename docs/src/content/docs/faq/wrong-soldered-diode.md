---
title: "Glow does not see any pulses"
description: "Measurement status stays on Waiting for pulses, although the meter flashes."
sidebar:
  order: 1
---

**Measurement status** on the device page says **Waiting for pulses**, but your meter does flash. Do you not see that status? Then [update Glow](/docs/advanced/firmware-updates/) to version 6.0.0 or newer.

Work through these checks from top to bottom. The easiest ones come first.

## 1. Look at the sensor board

The sensor board has two small lights. One shows that it has power. The other should go on and off with every flash of your meter.

- **No power light:** check **VCC** and **GND**.
- **The second light never changes:** continue with step 2.
- **The second light follows the meter, but Glow counts nothing:** go to step 4.

## 2. Adjust the sensor

Hold the bulb right over the light and keep daylight away. Then turn the small screw on the blue block slowly, until the second light just reacts to a flash.

## 3. Check the bulb

On some boards, the photodiode is soldered the wrong way round. It then does not react to your meter, wherever you set the screw. Compare yours with the left board:

![Two sensor boards. The left one has the photodiode soldered correctly, the right one has it reversed](~/assets/docs/correct_board.png)

Look inside the bulb. The larger, triangular part must be on the **positive** side of the board. If it is on the other side, unsolder the photodiode, turn it around and solder it back. Or order another sensor board.

Also check that you have a **photodiode** board. A similar board with a light-dependent resistor (LDR) looks much the same.

## 4. Check the signal wire

The wire must go from **DO** to the [right pin for your board](/docs/hardware/wiring/#pins-for-your-board). **AO** stays empty. Follow the labels on the board, because pins can be in a different place on another model.

## Read more

[Issue #34](https://github.com/klaasnicolaas/home-assistant-glow/issues/34) has more experiences with reversed photodiodes.
