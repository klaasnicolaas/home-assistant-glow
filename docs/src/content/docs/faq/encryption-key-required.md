---
title: "Home Assistant asks for an encryption key"
description: "Where the key comes from and where to find it."
sidebar:
  order: 9
---

The firmware from this website does not use a key. If Home Assistant asks for one, the Glow was most likely taken over in ESPHome, which can add a key.

## Find the key

1. Open ESPHome Device Builder and find your Glow.
2. Open its menu and select **Show encryption key**.
3. Copy the key and paste it in Home Assistant.

You can also find it in the YAML file, under `api:`, `encryption:`, `key:`.

## You did not use ESPHome

Install the [standard firmware](/install/) again over USB. If an old entry for this Glow is still in Home Assistant, remove it first. Then add Glow again.

If a fresh installation still asks for a key, tell us in [issue #870](https://github.com/klaasnicolaas/home-assistant-glow/issues/870).
