---
id: energy_dashboard
title: Energy Dashboard
description: Learn how to set up an energy dashboard in Home Assistant to monitor your energy usage.
---

# Add to Energy Dashboard

To monitor your energy usage, you can add the Home Assistant Glow to the [Energy Dashboard][energy]. This dashboard provides an overview of your energy consumption, costs, and trends over time.

## Which entities to add?

You can choose between the following entities to add to the Energy Dashboard:

- **sensor.home_assistant_glow_daily_energy**
- **sensor.home_assistant_glow_total_energy**

Choose one of these sensors for a given meter. Adding both counts consumption twice.

## How Daily Energy works

Glow counts the pulses accepted by the meter input. At 1000 imp/kWh, 250 pulses add 0.250 kWh. After several hours without pulses, the next pulse adds just 0.001 kWh. If the sensor detects extra flashes or misses real ones, check its placement and the [internal filter](/docs/configuration/internal_filter).

**Daily Energy** starts a new day at midnight in the device's configured time zone. **Total Energy** does not reset at midnight. Setting a new total with the reset button or API leaves today's consumption unchanged. Changing the pulse rate affects only future pulses for both sensors.

### Restoring Total Energy

Glow restores the last saved **Total Energy** reading in kWh on startup, even before Home Assistant provides the time. The first pulse adds to that reading. A manual adjustment, including a reset to zero, replaces the saved reading on the next save.

If no valid reading is available, including on the first upgrade from firmware without this feature, Total Energy starts at zero. To align it with your meter, set **Reset Value - Total Energy kWh** and press **Reset - Total Energy**.

### Restarts and time synchronization

Glow waits for valid time from Home Assistant before publishing Daily Energy. It restores the saved reading if it belongs to the same local date. It assigns any pulses counted while the clock was unavailable to the first date it can establish. If that gap spans midnight, Glow cannot split those pulses between days.

ESPHome normally writes changed preferences to flash every 60 seconds. A sudden power loss can lose pulses or manual adjustments since the last save. At steady consumption, this typically means up to about a minute of readings for both sensors. The ESP8266 firmware enables flash restoration for device preferences, including the daily reading. Glow cannot measure while powered off.

### Upgrading from power integration

The Daily Energy entity keeps its name and unit. The old power-based estimate is not imported, so the first day shows only consumption measured after upgrading. Existing historical statistics are not recalculated. If your custom YAML overrides the old sensor's integration method or power source, remove those overrides before compiling.

## Step-by-step guide to add entities

1. Open your Home Assistant dashboard/interface.
2. From the sidebar, click on **Energy**.
3. Click on the 3 dots in the top right corner and select **Energy Configuration**.
4. Click on **Add Consumption** and select the entity you want to add.
5. Optionally, you can setup the cost of your energy provider to get an overview of your energy costs.
6. Click **Save** to apply the changes.

:::note
If your Glow has just been added to Home Assistant, you may need to wait up to 2 hours before enough long-term statistics are stored to show in the Energy Dashboard.
:::

## Helpful resources

- [Home Assistant - Energy Management][energy]

[energy]: https://www.home-assistant.io/docs/energy