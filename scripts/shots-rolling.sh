#!/bin/sh
# Regenerates docs/screenshots/shutter-v2-*.png and rolling-*.png (needs the demo server on :8123 and Chrome).
cd "$(dirname "$0")/.."
OUT=docs/screenshots
S() { sh scripts/shot-item.sh "$1" "$OUT/$2.png" "$3" || true; }
C='"slatColor":{"ral":"7035"},"guideColor":{"ral":"7016"}'
BX='"box":{"color":{"ral":"7016"}}'
rs() { echo "{\"visual\":{\"type\":\"roller-shutter\",\"width\":1200,\"height\":1500,\"open\":0.5,$C,$BX,$1}}"; }
for m in facade reveal integrated interior; do
  S "$(rs "\"mounting\":\"$m\"")" "shutter-v2-$m" "az=0.55&el=0.1&zoom=0.55"
done
S "$(rs '"mounting":"reveal","open":0.4')" shutter-v2-closeup "az=0.75&el=0.12&zoom=0.2&off=380,-380,0"
S "$(rs '"mounting":"interior","operation":"strap","operationSide":"left"')" shutter-v2-interior-strap "view=interior&az=3.45&el=0.08&zoom=0.9&off=-350,-450,0"
S "$(rs '"mounting":"reveal","operation":"crank","operationSide":"right"')" shutter-v2-interior-crank "view=interior&az=2.85&el=0.08&zoom=0.9&off=350,-450,0"
rsb() { echo "{\"visual\":{\"type\":\"roller-shutter\",\"width\":1200,\"height\":1500,\"open\":0.5,$C,\"mounting\":\"reveal\",\"box\":{\"shape\":\"$1\",\"height\":180,\"depth\":180,\"color\":{\"ral\":\"7016\"}}}}"; }
for sh in round chamfered square rounded; do
  S "$(rsb $sh)" "shutter-v2-box-$sh" "nocontext=1&az=1.2&el=0.05&zoom=0.28&off=0,640,0"
done

# ---- zip screen and interior blind ----
sc() { echo "{\"visual\":{\"type\":\"screen/zip\",\"width\":2400,\"height\":2200,\"open\":0.35,\"fabricColor\":{\"ral\":\"7022\"},\"guideColor\":{\"ral\":\"9007\"},\"box\":{\"color\":{\"ral\":\"9007\"}},$1}}"; }
S "$(sc '"mounting":"facade","sill":0')" rolling-screen-facade "az=0.55&el=0.1&zoom=0.55"
S "$(sc '"mounting":"reveal","sill":0')" rolling-screen-reveal "az=0.55&el=0.1&zoom=0.55"
S "$(sc '"mounting":"beam"')" rolling-screen-beam "az=0.6&el=0.12&zoom=0.55"
S "{\"visual\":{\"type\":\"pergola/bioclimatic\",\"width\":4000,\"depth\":3000,\"height\":2600,\"posts\":4},\"components\":[{\"id\":\"screen\",\"instances\":[{\"visual\":{\"type\":\"screen/zip\",\"mount\":\"front\",\"open\":0.4,\"fabricColor\":{\"ral\":\"7022\"},\"guideColor\":{\"ral\":\"7016\"},\"box\":{\"color\":{\"ral\":\"7016\"}}}}]}]}" rolling-screen-pergola "az=0.5&el=0.15&zoom=0.7"
bl() { echo "{\"visual\":{\"type\":\"window/casement\",\"width\":1200,\"height\":1400,\"leaves\":[{\"opening\":\"fixed\"}]},\"components\":[{\"id\":\"blind\",\"instances\":[{\"visual\":{\"type\":\"blind/roller\",\"mount\":\"top\",\"open\":0.35,$1}}]}]}"; }
S "$(bl '"mounting":"reveal"')" rolling-blind-reveal "view=interior&az=3.5&el=0.08&zoom=0.6"
S "$(bl '"mounting":"sash","guides":true,"box":{"kind":"none"}')" rolling-blind-sash-bare "view=interior&az=3.5&el=0.08&zoom=0.6"
