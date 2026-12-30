---
title: "The firmware does not load"
description: "The installer cannot download the firmware, or says your board is not supported."
sidebar:
  order: 7
---

## Failed to download manifest

The installer could not get the list of firmware files from the internet. Your board is probably fine.

1. Reload the page and try again.
2. Turn off ad blockers and VPNs for this site.
3. Try another browser (Chrome or Edge) or another network.

## Your board is not supported

The installer supports the **ESP32** and **ESP32-C3**. For an **ESP8266**, see [how to reinstall 5.0.0](/faq/esp8266/). Other chips, such as the ESP32-S2, ESP32-S3 and ESP32-C6, do not work with it. The name is usually printed on the metal cover of the chip.

## Report it

Does it still fail with a supported board? [Open an issue](https://github.com/klaasnicolaas/home-assistant-glow/issues) with a photo of the board, a link to the shop and the exact message.
