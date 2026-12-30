---
title: "Customize the firmware"
description: "Change how Glow works with your own ESPHome configuration."
sidebar:
  order: 3
---

Glow runs on [ESPHome](https://esphome.io). If the settings in Home Assistant are not enough, you can take over the configuration and change anything you like.

You do not need this for the [pulse rate](/docs/configuration/pulse-rate/), the [internal filter](/docs/configuration/internal-filter/) or [the total](/docs/configuration/energy-dashboard/#match-the-total-to-your-meter). Those are settings on the device page.

## Before you take control

- Automatic updates from this website stop. From then on, you build and install new versions yourself.
- If you turn on encryption, Home Assistant asks for the key.
- You can go back, but only by [installing Glow again](#go-back-to-the-standard-firmware) over USB.

## Take control

1. Install [ESPHome Device Builder](https://esphome.io/guides/getting_started_hassio/) in Home Assistant and open it.
2. Find your Glow under the discovered devices. It must be on the same network.
3. Select **Take control** and follow the steps.

You now have a short YAML file. It looks almost empty because it loads Glow's own configuration from GitHub. You only add what you want to change.

## Change something

Each part of Glow has an ID. With `!extend` and that ID, you change one part and keep the rest. This example shows **Total Energy** with five decimals instead of three:

```yaml title="your_glow_config.yaml"
sensor:
  - id: !extend sensor_energy_pulse_meter
    total:
      accuracy_decimals: 5
```

Add it to the bottom of your file, then select **Install**.

:::caution[Use each heading once]
If your file already has a line such as `sensor:` or `substitutions:`, add your change below that line. A second one gives an error.
:::

## Find the right ID

| ID | What it is |
| --- | --- |
| `sensor_energy_pulse_meter` | **Power Consumption**, with **Total Energy** under `total:` |
| `sensor_total_daily_energy` | **Daily Energy** |
| `led_red` | The red flash of the status light |
| `ota_esphome` | Updates over the network |

The rest is in the files that Glow is made of:

- [`pulse_meter.yaml`](https://github.com/klaasnicolaas/home-assistant-glow/blob/main/components/pulse_meter.yaml): counting, power and energy
- [`status_led.yaml`](https://github.com/klaasnicolaas/home-assistant-glow/blob/main/components/status_led.yaml): the status light
- [`updates.yaml`](https://github.com/klaasnicolaas/home-assistant-glow/blob/main/components/updates.yaml): updates
- [`basis.yaml`](https://github.com/klaasnicolaas/home-assistant-glow/blob/main/components/basis.yaml): Wi-Fi details, the clock and the restart button

## Ready-made changes

- [Send fewer readings](/faq/reduce-sensor-data/)
- [Use a different pin](/docs/hardware/wiring/#use-a-different-pin)
- [Set a password for updates](/faq/how-to-set-ota-password/)
- [Get the time from the internet](/faq/daily-energy-reset/#use-an-internet-time-server)

## Go back to the standard firmware

1. Keep a copy of your YAML file, in case you want it back.
2. Connect the board over USB and [install the firmware](/install/) again.
3. Join your Wi-Fi and add Glow to Home Assistant again.

Your changes are gone, and Glow updates itself again.

## Learn more

ESPHome explains [how to extend a package](https://esphome.io/components/packages/#extend) and lists [all options of the pulse meter](https://esphome.io/components/sensor/pulse_meter/).
