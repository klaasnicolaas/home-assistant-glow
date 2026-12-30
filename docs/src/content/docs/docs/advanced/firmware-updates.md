---
title: "Update the firmware"
description: "Install a new version of Glow from Home Assistant, or by hand."
sidebar:
  order: 4
---

Glow checks for new versions by itself. When there is one, Home Assistant shows it on the **Settings** page.

## From Home Assistant

1. Open **Settings** and select the update for your Glow.
2. Read the release notes, then select **Install**.

Glow restarts with the new version. Your settings and readings stay.

:::note
Did you [take control in ESPHome](/docs/advanced/firmware-changes/)? Then use [ESPHome Device Builder](#from-esphome-device-builder) instead.
:::

## From Glow's own web page

Use this if you do not use Home Assistant, or if the update fails there.

1. Download the file for your board. Choose **Standard** if you installed that version, or **Basic** if your Glow has no status light.

    | Board | Standard | Basic |
    | --- | --- | --- |
    | ESP32 | [Download](https://glow-energy.io/home-assistant-glow/esp32/home-assistant-glow-esp32.ota.bin) | [Download](https://glow-energy.io/glow-basic/esp32/glow-basic-esp32.ota.bin) |
    | ESP32-C3 | [Download](https://glow-energy.io/home-assistant-glow/esp32c3/home-assistant-glow-esp32c3.ota.bin) | [Download](https://glow-energy.io/glow-basic/esp32c3/glow-basic-esp32c3.ota.bin) |
    | ESP8266 | [Download](https://glow-energy.io/home-assistant-glow/esp8266/home-assistant-glow-esp8266.ota.bin) | [Download](https://glow-energy.io/glow-basic/esp8266/glow-basic-esp8266.ota.bin) |

2. Open Glow's IP address in your browser.
3. Scroll to **OTA Update** and choose the file.
4. Select **Update** and keep Glow powered until it has restarted.

## From ESPHome Device Builder

If you manage Glow yourself, you also install its updates yourself.

1. Open ESPHome Device Builder and find your Glow.
2. Select **Install**, then **On the network**.
