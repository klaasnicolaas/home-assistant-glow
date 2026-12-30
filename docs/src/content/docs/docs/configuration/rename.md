---
title: "Rename your Glow"
description: "Give your Glow a name you recognize in Home Assistant."
sidebar:
  order: 3
---

A new Glow has a name like `home-assistant-glow-3c1414`. The last part comes from the board itself, so that two Glows never share a name. In Home Assistant you can call it anything you like, for example "Electricity meter".

1. Open [Settings > Devices & services > ESPHome](https://my.home-assistant.io/redirect/integration/?domain=esphome) and select your Glow.
2. In the top-right corner, select **Edit settings**.
3. Enter a **Name**. You can also choose the area, such as the hallway or the meter cupboard.
4. Select **Update**.

To get the original name back, clear the **Name** field.

## What about the entity IDs?

Your automations and dashboards use entity IDs, such as `sensor.home_assistant_glow_daily_energy`. They can stay as they are.

If you want them to match the new name, open the menu on the device page and select **Recreate entity IDs**. Do this before you build automations. Afterwards, you have to update every automation, script and dashboard that uses the old IDs.
