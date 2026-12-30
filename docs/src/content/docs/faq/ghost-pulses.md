---
title: "Impossible power spikes"
description: "Glow suddenly reports hundreds of kilowatts, or counts more than your meter."
sidebar:
  order: 2
---

A jump to 1000 kW is not real. Glow has counted a flash that was not there, very shortly after another one. That can come from a reflection, another light or electrical noise.

1. **Keep other light out.** Place the sensor flat against the meter and cover it, also from the lights next to it.
2. **Check the count.** [Compare the flashes](/docs/configuration/pulse-diagnostics/#compare-the-counts) on your meter with what Glow counts.
3. **Raise the filter.** Still too many? Set the [internal filter](/docs/configuration/internal-filter/) to `5000`, and then to `10000` if needed.
