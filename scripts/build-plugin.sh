#!/bin/sh
# Builds dist/oqf-3d-plugin.js (IIFE, window.OQF3D = create3DPlugin()) and dist/oqf-3d-plugin.esm.js (ESM, three.js bundled
# and tree-shaken, no import map needed). Needs esbuild: ESBUILD=/path/to/esbuild, else `esbuild` on the PATH, else the
# local install (./node_modules/.bin/esbuild).
set -e
cd "$(dirname "$0")/.."
ES="${ESBUILD:-$(command -v esbuild || echo ./node_modules/.bin/esbuild)}"
mkdir -p dist
# GLTF export is the one three.js add-on we do not ship in the plugin: exportGLTF() rejects there (use the full viewer).
STUB=$(mktemp -d)/gltf-stub.js
echo "export class GLTFExporter { parseAsync() { return Promise.reject(new Error('exportGLTF is not included in the plugin bundle')); } }" > "$STUB"
COMMON="--bundle --minify --target=es2020 --legal-comments=none --alias:three=./vendor/three/three.module.js --alias:three/addons/controls/OrbitControls.js=./vendor/three/addons/controls/OrbitControls.js --alias:three/addons/exporters/GLTFExporter.js=$STUB --log-level=warning"
$ES src/plugin.js $COMMON --format=iife --global-name=__oqf3d --footer:js="window.OQF3D=__oqf3d.create3DPlugin();" --outfile=dist/oqf-3d-plugin.js
$ES src/plugin.js $COMMON --format=esm --outfile=dist/oqf-3d-plugin.esm.js
ls -l dist
for f in dist/*.js; do printf '%s gzip: ' "$f"; gzip -9c "$f" | wc -c; done
