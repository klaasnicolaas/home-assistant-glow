---
title: "The installer cannot reach the board"
description: "The board is not in the list, or Connecting never finishes."
sidebar:
  order: 6
---

## The board is not in the list

1. **Try another USB cable.** Many cables only carry power. Use one that also works for copying files, from a phone for example.
2. **Try another USB port,** directly on the computer and not through a hub.
3. **Install the driver** for the USB chip on your board. Look for the text on the small chip near the USB port: [CP210x](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers) or [CH340](https://www.wch-ic.com/downloads/CH341SER_EXE.html). Newer computers often have it already.

## Connecting never finishes

1. Close other programs and tabs that may use the board, such as the Arduino IDE or ESPHome.
2. Unplug the board, plug it back in and reload the page.
3. Hold down the `boot` button on the board while you select **Install**. Release it when the installation starts.

Still no luck? Press `F12` in your browser and open the **Console** tab. An error such as `Buffer overrun` points to a bad connection. Try another cable first.
