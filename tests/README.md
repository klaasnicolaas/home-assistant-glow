# Energy regression tests

Use a Python 3.14 virtual environment on Linux with a C++ compiler (e.g. g++).
From the repository root, install the dependencies once and run pytest.

```sh
python -m pip install --group test
pytest
```

Run a single case with `pytest -k restart` or `pytest -k resume`.

## How the tests work

The session fixture in `conftest.py` compiles `fixtures/glow.yaml` once with the
production pulse meter package. Each test starts its own ESPHome process
with fresh preferences. Only the restart test reuses them for a second boot.
The scenarios in `test_energy.py` use `glow.py` to interact with the host.

The host listens on a dynamically selected TCP port with a random encryption
key per session. The pytest client connects to 127.0.0.1 using aioesphomeapi.
It subscribes to published sensor readings and waits up to five seconds for
the expected values. No Home Assistant instance is needed.

The test-only API actions inject GPIO interrupts and control a UTC clock.
The host shortens the pulse timeout to one second and the preferences write
interval to 100 ms. The restart button requests a clean ESPHome shutdown.

| Scenario | Expected readings in kWh |
| --- | --- |
| Batch | 250 pulses at 1000 imp/kWh give 0.250 daily and total. |
| Burst and silence | At 10000 imp/kWh, both sensors report the same sequence ending at 0.001, without idle repeats. |
| Last second | Three pulses at 23:59:59 publish 0.003 before two more give 0.002 daily and 0.005 total the next day. |
| Resume | After zero power and an eight-hour clock jump, one more pulse gives 0.251. |
| Midnight | Daily drops to 0 without a pulse. Total stays at 0.010. |
| Clock sync | Total reaches 0.010 before sync. Daily is unavailable until sync, then reaches 0.010. |
| Manual adjustment | Resetting total to 5 preserves daily. One pulse gives 0.011 daily and 5.001 total. |
| Rate changes | Starting at 0.010, 20 pulses at 500 or 2000 imp/kWh give 0.050 or 0.020 respectively. |
| Restart | Total and rate restore before sync. The first new pulse gives 0.0105 daily and 5.0105 total. |

## Device checks for relevant firmware changes

- Check real LED pulses and the internal filter against a known pulse count.
- Let both readings settle and wait for the configured flash write interval.
  Power cycle the board on the same day, let Home Assistant synchronize time,
  then verify both readings and the increment from the next pulse.
- Check that an OTA update preserves the readings and pulse rate and that
  Home Assistant reconnects.
