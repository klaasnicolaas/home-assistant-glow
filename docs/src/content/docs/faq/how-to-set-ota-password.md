---
title: "Set a password for updates"
description: "Prevent others on your network from installing firmware on your Glow."
sidebar:
  order: 11
---

By default, any device on your network can send new firmware to Glow. In [your own configuration](/docs/advanced/firmware-changes/) you can require a password:

```yaml title="your_glow_config.yaml"
ota:
  - id: !extend ota_esphome
    password: "your_password"
```

This covers updates from ESPHome. Glow's own web page can also install firmware, and does not ask for this password. To protect it, [add a login to the web page](https://esphome.io/components/web_server/):

```yaml title="your_glow_config.yaml"
web_server:
  auth:
    username: admin
    password: "your_password"
```

ESPHome lists [all update options](https://esphome.io/components/ota/).
