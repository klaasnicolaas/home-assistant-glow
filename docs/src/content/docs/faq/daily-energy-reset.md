---
title: "Daily Energy does not start at zero at midnight"
description: "The daily reading keeps counting, or resets at the wrong time."
sidebar:
  order: 4
---

Glow has no clock of its own. It gets the time from Home Assistant.

1. Check that Glow is added to Home Assistant and online.
2. Check the time zone in Home Assistant, under **Settings** > **System** > **General**.
3. Update Home Assistant if Glow resets a few hours too early or too late. From version 2026.3 on, it also tells Glow your time zone.
4. Press **Restart** on the Glow device page.

## Use an internet time server

This is for [your own configuration](/docs/advanced/firmware-changes/), for example if Glow runs without Home Assistant. Fill in [your own time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).

```yaml title="your_glow_config.yaml"
time:
  - platform: sntp
    id: sntp_time
    timezone: Europe/Amsterdam
```
