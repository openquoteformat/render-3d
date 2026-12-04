#!/bin/sh
# Screenshot of an item given as JSON: scripts/shot-item.sh '<json>' out.png ['extra&query'] (bare 3D view; needs the demo server)
Q=$(node -e 'process.stdout.write(encodeURIComponent(process.argv[1]))' "$1")
SIZE=${SIZE:-1200,800} sh "$(dirname "$0")/shot.sh" "item=$Q&bare=1&$3" "$2"
