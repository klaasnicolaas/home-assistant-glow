---
title: "Connect Glow to another Wi-Fi network"
description: "What to do when you get a new router or change your Wi-Fi password."
sidebar:
  order: 8
---

If Glow cannot find your Wi-Fi for about 90 seconds, it opens a network of its own.

1. On your phone, connect to the Wi-Fi network **Home Assistant Glow**, or **Glow Basic** if you installed that version. It has no password.
2. A page opens by itself. If it does not, go to `http://192.168.4.1` in your browser.
3. Choose your new network and enter the password. Glow needs a 2.4 GHz network.

Glow then joins the new network. Home Assistant finds it again if it is on the same network. Your settings and readings stay.

:::note
Did you [take control in ESPHome](/docs/advanced/firmware-changes/)? Then change the Wi-Fi details there and install the firmware again.
:::
