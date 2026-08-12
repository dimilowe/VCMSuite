#!/usr/bin/env bash
# Install Python audio dependencies.
# Packages go to .pythonlibs via python3 (3.12) pip, then we
# ensure pedalboard is also available to the python3.11 PYTHON_BIN
# by downloading the cp311 wheel and extracting it directly.

set -e

PY311_SITE=".pythonlibs/lib/python3.11/site-packages"

echo "[install_python_deps] Installing requirements..."
python3 -m pip install -r python/requirements.txt

echo "[install_python_deps] Installing basic-pitch and tflite-runtime..."
python3 -m pip install --no-deps basic-pitch==0.4.0 tflite-runtime==2.14.0

echo "[install_python_deps] Ensuring pedalboard cp311 wheel is in python3.11 site-packages..."
# Only download+install if pedalboard is missing or wrong ABI
if ! /home/runner/workspace/.pythonlibs/bin/python3.11 -c "import pedalboard" 2>/dev/null; then
  TMP_DIR=$(mktemp -d)
  python3 -m pip download pedalboard \
    --only-binary :all: \
    --python-version 3.11 \
    --platform manylinux_2_17_x86_64 \
    --abi cp311 \
    -d "$TMP_DIR" 2>&1
  python3 -c "
import zipfile, os, glob
site = '$PY311_SITE'
os.makedirs(site, exist_ok=True)
for whl in glob.glob('$TMP_DIR/pedalboard-*.whl'):
    print(f'Extracting {whl} -> {site}')
    with zipfile.ZipFile(whl) as z:
        z.extractall(site)
print('pedalboard cp311 installed.')
"
  rm -rf "$TMP_DIR"
else
  echo "[install_python_deps] pedalboard already importable under python3.11 — skipping."
fi

echo "[install_python_deps] Done."
