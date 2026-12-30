#include <array>
#include <cmath>
#include <cstdint>
#include <ctime>
#include <exception>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <string>

struct FakeTime {
  bool valid{false};
  int year{0};
  int month{0};
  int day_of_month{0};
  time_t timestamp{0};

  bool is_valid() const { return valid; }
};

struct FakeClock {
  FakeTime current;
  FakeTime now() const { return current; }
};

struct FakeNumber {
  double state{0};
};

struct FakeSensor {
  double state{std::numeric_limits<double>::quiet_NaN()};
  unsigned publications{0};

  void publish_state(double value) {
    state = value;
    publications += 1;
  }
};

FakeClock homeassistant_time;
FakeNumber select_pulse_rate{1000};
FakeNumber select_reset_total{0};
FakeSensor sensor_total_daily_energy;
std::array<double, 3> daily_totals{0, 0, 0};
double total_energy_kwh{0};
uint32_t accepted_pulses{0};
time_t last_pulse_time{0};
bool pulse_active{false};

#define id(identifier) identifier

namespace first_boot {
void update_energy(float reading) {
#include "update_energy.inc"
}
}  // namespace first_boot

namespace second_boot {
void update_energy(float reading) {
#include "update_energy.inc"
}
}  // namespace second_boot

#undef id

using UpdateFunction = void (*)(float);
UpdateFunction active_update = first_boot::update_energy;

void update_energy(float reading) { active_update(reading); }

void set_time(int year, int month, int day, int hour = 0, int minute = 0) {
  auto &time = homeassistant_time.current;
  time.valid = true;
  time.year = year;
  time.month = month;
  time.day_of_month = day;
  time.timestamp = static_cast<time_t>((((year * 10000LL + month * 100LL + day) * 24LL + hour) * 60LL + minute) * 60LL);
}

void clear_time() { homeassistant_time.current = FakeTime{}; }

void update_reading(double reading) { update_energy(static_cast<float>(reading)); }

void expect_near(const std::string &label, double actual, double expected, double tolerance = 0.000001) {
  if (!std::isfinite(actual) || std::fabs(actual - expected) > tolerance) {
    throw std::runtime_error(label + ": expected " + std::to_string(expected) + ", got " + std::to_string(actual));
  }
}

void expect_equal(const std::string &label, uint32_t actual, uint32_t expected) {
  if (actual != expected) {
    throw std::runtime_error(label + ": expected " + std::to_string(expected) + ", got " + std::to_string(actual));
  }
}

void expect_true(const std::string &label, bool condition) {
  if (!condition) {
    throw std::runtime_error(label);
  }
}

void expect_daily(double expected) { expect_near("Daily Energy", sensor_total_daily_energy.state, expected); }

void reboot() {
  active_update = second_boot::update_energy;
  accepted_pulses = 0;
  last_pulse_time = 0;
  pulse_active = false;
  sensor_total_daily_energy = FakeSensor{};
}

void batching() {
  set_time(2026, 12, 30, 8);
  update_reading(0);
  update_reading(250);
  expect_daily(0.250);
  expect_near("Total Energy", total_energy_kwh, 0.250);
  expect_equal("Accepted pulses", accepted_pulses, 250);

  update_reading(250);
  expect_daily(0.250);
  expect_near("Total Energy", total_energy_kwh, 0.250);

  update_reading(260);
  expect_daily(0.260);
  expect_near("Total Energy", total_energy_kwh, 0.260);
  expect_equal("Accepted pulses", accepted_pulses, 260);
}

void long_pause() {
  set_time(2026, 12, 30, 8);
  update_reading(0);
  update_reading(250);
  expect_daily(0.250);

  set_time(2026, 12, 30, 16);
  update_reading(251);
  expect_daily(0.251);
  expect_near("Total Energy", total_energy_kwh, 0.251);
  expect_equal("Accepted pulses", accepted_pulses, 251);
}

void midnight() {
  set_time(2026, 12, 29, 23, 59);
  update_reading(0);
  update_reading(250);
  expect_daily(0.250);

  set_time(2026, 12, 30, 0, 0);
  update_energy(-1);
  expect_daily(0);
  expect_near("Total Energy", total_energy_kwh, 0.250);

  set_time(2026, 12, 30, 0, 1);
  update_reading(275);
  expect_daily(0.025);
  expect_near("Total Energy", total_energy_kwh, 0.275);
}

void restart() {
  set_time(2026, 12, 30, 6);
  update_reading(0);
  update_reading(125);
  expect_daily(0.125);

  reboot();
  clear_time();
  update_reading(0);
  expect_true("Daily Energy published before clock synchronization", !std::isfinite(sensor_total_daily_energy.state));

  set_time(2026, 12, 30, 6, 1);
  update_energy(-1);
  expect_daily(0.125);
  expect_near("Total Energy", total_energy_kwh, 0.125);

  update_reading(1);
  expect_daily(0.126);
  expect_near("Total Energy", total_energy_kwh, 0.126);
  expect_equal("Accepted pulses after reboot", accepted_pulses, 1);
}

void time_sync() {
  clear_time();
  update_reading(0);
  update_reading(40);
  expect_true("Daily Energy published with an invalid clock", !std::isfinite(sensor_total_daily_energy.state));
  expect_near("Undated energy", daily_totals[2], 0.040);
  expect_near("Total Energy before synchronization", total_energy_kwh, 0.040);

  update_reading(100);
  expect_near("Undated energy after another batch", daily_totals[2], 0.100);
  expect_near("Total Energy after another batch", total_energy_kwh, 0.100);

  set_time(2027, 1, 1, 9);
  update_energy(-1);
  expect_daily(0.100);
  expect_near("Pending energy after synchronization", daily_totals[2], 0);
  expect_near("Total Energy after synchronization", total_energy_kwh, 0.100);
  expect_equal("Accepted pulses before synchronization", accepted_pulses, 100);
}

void manual_adjustment() {
  set_time(2026, 12, 30, 10);
  update_reading(0);
  update_reading(100);
  expect_daily(0.100);

  select_reset_total.state = 500;
  total_energy_kwh = select_reset_total.state;
  update_reading(0);
  expect_daily(0.100);
  expect_near("Adjusted Total Energy", total_energy_kwh, 500);

  update_reading(1);
  expect_daily(0.101);
  expect_near("Total Energy after adjustment and one pulse", total_energy_kwh, 500.001);
}

void rate_changes() {
  set_time(2026, 12, 30, 11);
  update_reading(0);
  update_reading(100);
  expect_daily(0.100);

  select_pulse_rate.state = 2000;
  update_reading(200);
  expect_daily(0.150);
  expect_near("Total Energy after the first rate change", total_energy_kwh, 0.150);

  select_pulse_rate.state = 500;
  update_reading(250);
  expect_daily(0.250);
  expect_near("Total Energy after the second rate change", total_energy_kwh, 0.250);
  expect_equal("Accepted pulses across rate changes", accepted_pulses, 250);
}

using Scenario = void (*)();
struct ScenarioEntry {
  const char *name;
  Scenario run;
};

const std::array<ScenarioEntry, 7> scenarios{{
    {"batching", batching},
    {"long_pause", long_pause},
    {"midnight", midnight},
    {"restart", restart},
    {"time_sync", time_sync},
    {"manual_adjustment", manual_adjustment},
    {"rate_changes", rate_changes},
}};

int main(int argc, char **argv) {
  if (argc != 2) {
    std::cerr << "usage: daily_energy_harness <scenario>\n";
    return 2;
  }

  const std::string requested = argv[1];
  for (const auto &scenario : scenarios) {
    if (requested == scenario.name) {
      try {
        scenario.run();
        std::cout << "[PASS] " << scenario.name << '\n';
        return 0;
      } catch (const std::exception &error) {
        std::cerr << "[FAIL] " << scenario.name << ": " << error.what() << '\n';
        return 1;
      }
    }
  }

  std::cerr << "unknown scenario: " << requested << '\n';
  return 2;
}
