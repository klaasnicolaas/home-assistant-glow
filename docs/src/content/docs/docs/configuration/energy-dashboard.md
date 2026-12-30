---
title: "Energy dashboard"
description: "Add Glow to the Energy dashboard, and understand its daily and total readings."
sidebar:
  order: 2
---

The [Energy dashboard](https://www.home-assistant.io/docs/energy/) in Home Assistant shows what you use per hour, day and month. If you enter your tariff, it shows the cost as well.

## Add Glow

1. In Home Assistant, go to **Settings** > **Dashboards** > **Energy**.
2. Under **Electricity grid**, select **Add grid connection**.
3. For the energy from the grid, choose **Daily Energy** of your Glow.
4. Add a price if you want to see costs, then save.

It can take up to two hours before the first numbers appear.

:::caution[Choose one]
Glow also has a **Total Energy** sensor. Either one works, but do not add both. Everything would count twice.
:::

## Daily or total?

| | Daily Energy | Total Energy |
| --- | --- | --- |
| Counts | Energy used today | All energy since you installed Glow |
| Goes back to zero | At midnight | Only when you reset it |
| Can match your meter | No | Yes, you can set the value |

Not sure? Take **Daily Energy**. If you ever change the total by hand, the dashboard could count that jump as energy you used.

## How often do the readings update?

From version 6.0.0, Glow counts each accepted pulse and sends changed energy readings once a second. During the last second before midnight, Glow sends changes as they happen so Home Assistant can receive the final daily reading before it resets. **Power Consumption** keeps its usual update rate.

## Match the total to your meter

You can make **Total Energy** show the same number as the display on your meter.

1. On the Glow device page, enter the reading at **Reset Value - Total Energy kWh**. Whole numbers only.
2. Press **Reset - Total Energy**.

Glow continues from there. **Daily Energy** does not change. If you use **Total Energy** in the Energy dashboard, do this before you add it.

## Restarts and power cuts

From version 6.0.0, Glow saves both readings about once a minute and continues from the last saved value. After a power cut you can miss up to a minute of readings, plus the energy used while Glow was off.

**Daily Energy** needs the time from Home Assistant. Until Glow has it, the daily reading waits. Flashes in the meantime are added once the time is known.
