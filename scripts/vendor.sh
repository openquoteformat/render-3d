#!/bin/sh
# Copies the few three.js files the demo needs from node_modules into vendor/
# so that the demo runs offline from any static server (no CDN).
set -e
cd "$(dirname "$0")/.."
T=node_modules/three
cp $T/build/three.module.js vendor/three/three.module.js
cp $T/examples/jsm/controls/OrbitControls.js vendor/three/addons/controls/
mkdir -p vendor/three/addons/exporters
cp $T/examples/jsm/exporters/GLTFExporter.js vendor/three/addons/exporters/
cp $T/examples/jsm/exporters/USDZExporter.js vendor/three/addons/exporters/
mkdir -p vendor/three/addons/libs
cp $T/examples/jsm/libs/fflate.module.js vendor/three/addons/libs/
mkdir -p vendor/three/addons/loaders vendor/three/addons/utils
cp $T/examples/jsm/loaders/GLTFLoader.js vendor/three/addons/loaders/
cp $T/examples/jsm/utils/BufferGeometryUtils.js vendor/three/addons/utils/
cp $T/LICENSE vendor/three/LICENSE
