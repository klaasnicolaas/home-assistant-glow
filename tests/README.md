# Energy regression tests

From the repository root, use a Python 3.14 virtual environment on Linux
with a C++ compiler (e.g. g++). Install the dependencies once.

```sh
python -m pip install -r tests/requirements.txt
python tests/run.py
```

The runner compiles the production pulse meter package for ESPHome's host
platform. Each run starts with an empty preferences directory. Two processes
share that directory to exercise ESPHome's save and restore logic. The test
checks published sensor states, including the first pulse after restart.
A failed check, a timeout or an incomplete boot fails the run.

| Step | Daily Energy (kWh) | Total Energy (kWh) |
| --- | ---: | ---: |
| 250 pulses at 1000 imp/kWh before clock sync | unavailable | 0.250 |
| Clock sync | 0.250 | 0.250 |
| First pulse after idle timeout and an eight-hour clock jump | 0.251 | 0.251 |
| Local midnight (UTC) without a pulse | 0 | 0.251 |
| 10 new pulses | 0.010 | 0.261 |
| Set total to 5 kWh with the reset button | 0.010 | 5.000 |
| 20 pulses at 2000 imp/kWh | 0.020 | 5.010 |
| Restart on the same day | 0.020 | 5.010 |
| First pulse at the restored rate | 0.0205 | 5.0105 |

The test injects GPIO interrupts and controls wall time. It shortens the
pulse timeout to one second and the preferences write interval to 100 ms.
The process exits after allowing time for a normal save. This does not
simulate sudden power loss during a write.

## Device checks for relevant firmware changes

- Check real LED pulses and the internal filter against a known pulse count.
- Let both readings settle and wait for the configured flash write interval.
  Power cycle the board on the same day, let Home Assistant synchronize time,
  then verify both readings and the increment from the next pulse.
- Check that an OTA update preserves the readings and pulse rate and that
  Home Assistant reconnects.
