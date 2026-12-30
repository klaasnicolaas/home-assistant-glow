"""Run with python3 tests/test_daily_energy.py and a C++17 compiler."""

from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from textwrap import dedent

# Compile the actual ESPHome lambda with a controllable local clock.
source = (Path(__file__).resolve().parents[1] / "components/pulse_meter.yaml").read_text()
script = source.split("  - id: update_daily_energy\n", 1)[1]
body = dedent(script.split("      - lambda: |-\n", 1)[1].split("\nsensor:", 1)[0])
assert "id(total_offset_kwh) = id(select_reset_total).state;" in source
total_filter = source.split("      id: sensor_total_energy\n", 1)[1].split(
    "- lambda: ", 1
)[1].splitlines()[0]
assert "id: sensor_energy_pulse_meter\n          value: 0" in source
assert "id: update_daily_energy\n              reading: !lambda return x;" in source

program = r"""
#include <array>
#include <cassert>
#include <cmath>

#define id(x) x
struct Clock {
  int year = 0, month = 0, day_of_month = 0;
  Clock now() const { return *this; }
  bool is_valid() const { return year >= 2020; }
} homeassistant_time;
struct Sensor {
  float state = NAN;
  int updates = 0;
  void publish_state(float x) { state = x; ++updates; }
} sensor_total_daily_energy, select_pulse_rate{1000};
std::array<double, 3> daily_totals{};
float total_offset_kwh = 0;
float total(float x) {
""" + total_filter + r"""
}

// Each template instantiation gets fresh static state, just like a reboot.
template<int Boot> void sample(float reading = -1) {
""" + body + r"""
}
void expect(double kwh) {
  assert(std::abs(sensor_total_daily_energy.state - kwh) < 1e-6);
}
int main() {
  auto &sensor = sensor_total_daily_energy;
  sample<0>(0);
  sample<0>(100);
  assert(std::isnan(sensor.state));
  homeassistant_time = {2026, 3, 29};
  sample<0>();
  expect(0.100);
  sample<0>(250);
  expect(0.250);
  int updates = sensor.updates;
  for (int i = 0; i < 8 * 3600; ++i) sample<0>();
  assert(sensor.updates == updates);
  sample<0>(251);
  expect(0.251);

  // The button and API both zero the hardware count for every adjustment.
  for (float adjustment : {50000.f, 100.f, 0.f}) {
    total_offset_kwh = adjustment;
    sample<0>(0);
    assert(total(0) == adjustment);
    expect(0.251);
  }
  sample<0>(1);
  expect(0.252);
  assert(std::abs(total(1) - 0.001) < 1e-6);
  sensor = {};
  sample<1>(0);
  expect(0.252);
  sample<1>(1);
  expect(0.253);

  homeassistant_time = {2026, 3, 30};
  sample<1>();
  expect(0);
  sample<1>(101);
  select_pulse_rate.state = 2000;
  sample<1>();
  expect(0.100);
  sample<1>(201);
  expect(0.150);

  // A batch arriving before the first timer tick belongs to the new day.
  homeassistant_time = {2026, 3, 31};
  sample<1>(202);
  sample<1>();
  expect(0.0005);

  sensor = {};
  homeassistant_time = {};
  sample<2>(4);
  assert(std::isnan(sensor.state));
  homeassistant_time = {2027, 1, 1};
  sample<2>();
  expect(0.002);
  homeassistant_time = {2027, 1, 2};
  sample<3>(0);
  sample<3>(100);
  expect(0.050);
  select_pulse_rate.state = 1000;
  sample<3>(200);
  expect(0.150);
  daily_totals = {20270102, NAN, -1};
  sample<4>(0);
  expect(0);
}
"""
with TemporaryDirectory() as tmp:
    binary = Path(tmp) / "daily_energy"
    run(["c++", "-std=c++17", "-Wall", "-Wextra", "-x", "c++", "-", "-o", binary],
        input=program, text=True, check=True)
    run([binary], check=True)
