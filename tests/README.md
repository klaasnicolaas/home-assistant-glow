# Daily Energy regression tests

Run from the repository root:

```sh
python3 tests/run_daily_energy_tests.py
```

The runner needs Python 3 and a C++17 compiler. It uses no third-party Python packages, ESPHome installation, firmware, or physical meter. Build files are created in a temporary directory and removed after the run.

The runner extracts the production `update_energy` lambda from `components/pulse_meter.yaml` and compiles that exact code into a small harness. The harness supplies a controllable clock, pulse counter, pulse rate, and persistent daily totals. A second compiled copy models the reset of the session counter after a reboot while retaining restored energy totals.

## Covered behavior

| Scenario | Expected behavior |
| --- | --- |
| `batching` | 250 pulses at 1000 imp/kWh add 0.250 kWh; repeated counter values add nothing. |
| `long_pause` | One pulse after an eight-hour pause adds exactly 0.001 kWh, independent of the pause duration. |
| `midnight` | Daily Energy resets at local midnight, including without a pulse, while Total Energy remains cumulative. |
| `restart` | A restored same-day reading survives a reboot and the next pulse is counted once. |
| `time_sync` | Pulses received before clock synchronization remain pending and are assigned to the first valid local date. |
| `manual_adjustment` | Setting Total Energy to 500 kWh leaves Daily Energy unchanged; later pulses increment both correctly. |
| `rate_changes` | A rate change affects only later pulse increments, with explicit kWh assertions at 1000, 2000, and 500 imp/kWh. |

Each scenario runs in a separate process so its initial counter and static state are independent. Assertions cover both Daily and Total Energy as well as accepted pulse counts where relevant.

## Mutation check

After the seven scenarios pass, the runner deliberately replaces `reading - previous` with `reading - previous * 0` in a temporary copy. This simulates a resume jump that counts the entire pulse counter again instead of only the new pulse. The `long_pause` scenario must fail against that copy, and the overall command succeeds only when both the production scenarios pass and this mutation is rejected. A compilation failure in either copy fails the command rather than counting as a successful mutation check.
