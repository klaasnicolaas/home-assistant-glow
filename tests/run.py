"""Compile the Glow meter once and run two boots with shared preferences."""

import os
from pathlib import Path
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
PROGRAM = HERE / ".esphome/build/glow-test/.pioenvs/glow-test/program"


def main():
    subprocess.run(
        [sys.executable, "-m", "esphome", "compile", "host.yaml"],
        cwd=HERE,
        check=True,
    )
    with tempfile.TemporaryDirectory() as preferences:
        for phase in ("first", "restart"):
            print(f"Running {phase} boot", flush=True)
            result = subprocess.run(
                [PROGRAM],
                env={**os.environ, "ESPHOME_PREFDIR": preferences, "GLOW_BOOT": phase},
                stdout=subprocess.PIPE,
                text=True,
                timeout=30,
            )
            print(result.stdout, end="")
            result.check_returncode()
            if f"PASS {phase}" not in result.stdout.splitlines():
                sys.exit(f"Missing completion marker for {phase} boot")


if __name__ == "__main__":
    main()
