---
title: "Glow sends too many readings"
description: "Send an average now and then, instead of a reading for every flash."
sidebar:
  order: 5
---

Glow sends its readings with every flash. At 1000 imp/kWh and 3600 W, that is one flash per second and about 10,000 changes per hour in Home Assistant.

You can slow that down in [your own configuration](/docs/advanced/firmware-changes/). This example sends the average power every 10 seconds and the energy once a minute, about 480 changes per hour. Glow still counts every flash.

```yaml title="your_glow_config.yaml"
sensor:
  - id: !extend sensor_energy_pulse_meter
    filters:
      - throttle_average: 10s
      - filter_out: nan
    total:
      filters:
        - heartbeat: 60s
  - id: !extend sensor_total_daily_energy
    filters:
      - heartbeat: 60s
```

ESPHome lists [all the filters you can use](https://esphome.io/components/sensor/#sensor-filters).
