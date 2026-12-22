#!/bin/bash
# Gets a new machine ready.
#   tools/setup.sh         what it takes to build and pack the app: Node packages and Pillow
#   tools/setup.sh tests   also Playwright with Chromium for the browser tests
#   tools/setup.sh all     also WebKitGTK (Safari's engine) and clang/lld for the iOS shell (Ubuntu or Debian, needs root)
set -e; cd "$(dirname "$0")/.."
pip_() { python3 -m pip install -q "$@" 2>/dev/null || python3 -m pip install -q --break-system-packages "$@"; }
npm ci --no-audit --no-fund
python3 -c 'import PIL' 2>/dev/null || pip_ pillow
if [ "$1" = tests ] || [ "$1" = all ]; then
  python3 -c 'import playwright' 2>/dev/null || pip_ playwright
  python3 - <<'EOF' || python3 -m playwright install chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch().close()
EOF
fi
if [ "$1" = all ]; then
  apt-get update -qq; apt-get install -y -qq xvfb python3-gi python3-gi-cairo gir1.2-gtk-3.0 gir1.2-webkit2-4.1 clang lld
fi
echo ready
