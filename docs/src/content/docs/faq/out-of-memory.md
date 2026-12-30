---
title: "Out of memory while building"
description: "ESPHome stops with error 4 when it builds your own firmware."
sidebar:
  order: 10
---

Building firmware takes a lot of memory. On a small computer, such as a Raspberry Pi with little RAM, ESPHome can run out and stop with **error 4**.

Let it do one thing at a time. Add this line under the `esphome:` heading that is already in [your configuration](/docs/advanced/firmware-changes/):

```yaml title="your_glow_config.yaml" {2}
esphome:
  compile_process_limit: 1
```

Building takes longer, but needs less memory.

If you did not change anything in the firmware, you do not have to build it at all. [Install the ready-made version](/install/).
