#!/usr/bin/env python3
import shutil
import subprocess
import sys
import tempfile
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCENARIOS = (
    "batching",
    "long_pause",
    "midnight",
    "restart",
    "time_sync",
    "manual_adjustment",
    "rate_changes",
)


def production_lambda():
    lines = (ROOT / "components" / "pulse_meter.yaml").read_text(encoding="utf-8").splitlines(keepends=True)
    script_index = next((i for i, line in enumerate(lines) if line == "  - id: update_energy\n"), None)
    if script_index is None:
        raise RuntimeError("update_energy script not found")
    lambda_index = next((i for i in range(script_index + 1, len(lines)) if lines[i] == "      - lambda: |-\n"), None)
    if lambda_index is None:
        raise RuntimeError("update_energy lambda not found")
    end = next((i for i in range(lambda_index + 1, len(lines)) if lines[i].startswith("sensor:")), None)
    if end is None:
        raise RuntimeError("end of update_energy lambda not found")
    return textwrap.dedent("".join(lines[lambda_index + 1 : end]))


def compile_and_run(source, directory, scenarios):
    directory.mkdir(parents=True)
    (directory / "update_energy.inc").write_text(source, encoding="utf-8")
    binary = directory / "daily_energy_harness"
    compiler = shutil.which("c++")
    if compiler is None:
        raise RuntimeError("a C++17 compiler is required")
    build = subprocess.run(
        [
            compiler,
            "-std=c++17",
            "-Wall",
            "-Wextra",
            "-Werror",
            "-pedantic",
            "-I",
            str(directory),
            str(ROOT / "tests" / "daily_energy_harness.cpp"),
            "-o",
            str(binary),
        ],
        cwd=ROOT,
        text=True,
        capture_output=True,
    )
    if build.stdout:
        print(build.stdout, end="")
    if build.stderr:
        print(build.stderr, end="", file=sys.stderr)
    if build.returncode:
        return None

    passed = True
    for scenario in scenarios:
        result = subprocess.run([str(binary), scenario], cwd=ROOT, text=True, capture_output=True)
        if result.stdout:
            print(result.stdout, end="")
        if result.stderr:
            print(result.stderr, end="", file=sys.stderr)
        passed = passed and result.returncode == 0
    return passed


def main():
    source = production_lambda()
    with tempfile.TemporaryDirectory(prefix="glow-daily-energy-") as temporary:
        root = Path(temporary)
        production_result = compile_and_run(source, root / "production", SCENARIOS)
        if production_result is None:
            print("production harness build failed", file=sys.stderr)
            return 1
        if not production_result:
            return 1

        original = "const double delta = reading - previous;"
        mutation = "const double delta = reading - previous * 0;"
        if source.count(original) != 1:
            raise RuntimeError("resume-jump mutation target not found exactly once")
        mutated = source.replace(original, mutation, 1)
        print("Running resume-jump mutation; long_pause must reject re-counting the full pulse counter")
        mutation_result = compile_and_run(mutated, root / "resume-jump-mutation", ("long_pause",))
        if mutation_result is None:
            print("mutation check failed: mutated harness did not build", file=sys.stderr)
            return 1
        if mutation_result:
            print("mutation check failed: long_pause accepted the resume jump", file=sys.stderr)
            return 1
        print("[PASS] resume-jump mutation was rejected as expected")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, RuntimeError) as error:
        print(f"test runner error: {error}", file=sys.stderr)
        sys.exit(2)
