#!/bin/sh
# Headless Chrome screenshot of a demo URL: scripts/shot.sh "<query>" out.png
# URLBASE overrides the page (the simulator: URLBASE=http://127.0.0.1:8123/render-3d/simulator/index.html with the server rooted at the workspace).
# Needs the demo server (`npm run serve`) running on port 8123.
# A throw-away profile and --no-proxy-server keep it independent from the user's Chrome.
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="${TMPDIR:-/tmp}/render3d-chrome-profile"
"$CHROME" --headless=new --user-data-dir="$PROFILE" --no-proxy-server --screenshot="$2" \
  --window-size=${SIZE:-1200,800} --force-device-scale-factor=${SCALE:-1} --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
  --virtual-time-budget=8000 "${URLBASE:-http://127.0.0.1:8123/demo/index.html}?$1" 2>&1 | grep -E "Uncaught|Error:|screenshot" | grep -v CVDisplay
