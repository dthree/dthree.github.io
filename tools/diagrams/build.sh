#!/bin/sh
# Regenerates every diagram in src/img from the generators here. Run from anywhere.
set -e
here="$(cd "$(dirname "$0")" && pwd)"
img="$here/../../src/img"
cp "$here/step1-base.svg" "$img/step1-rooms.svg"
cp "$here/step2-base.svg" "$img/step2-office.svg"
python3 "$here/apply_rows.py"
python3 "$here/step3.py"
python3 "$here/step45.py"
