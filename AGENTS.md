# AGENTS.md: developing `render-3d`

Read this first if you are an AI coding agent working in this repository.

## Purpose

A small browser library that draws procedural 3D models of joinery and outdoor products (window, roller shutter, pergola, door) from the `visual` object of an OpenQuote Format (OQF) configured item, and updates them live from JSON Patches. The input fields are documented in `VISUAL-FIELDS.md` (a proposal for future OQF product profiles): keep that file in sync with the code.

## Repository map

- `src/registry.js`: the **family registry** (`registerFamily`, `getFamily`, `familyOf`). The core knows no family by name.
- `src/families/`: one file per family (`window.js`, `roller-shutter.js`, `screen.js`, `blind.js`, `pergola.js`, `sliding-wall.js`, `door.js`, `gate.js`; `rolling-fields.js` holds the validation shared by the rolling families): its normaliser and its `registerFamily(...)` call; `index.js` imports them all.
- `src/common.js`: PURE. The common members of `visual` (OQF 12.1.1: `fidelity`, `environment`, `placement`, `opening` / `ordered` / `overall`, `sides`, `media`): `normalizeCommon` (run by `normalizeVisual` on every family; the result is the non-enumerable `.common` of the normalised visual), `withCommonGeometry`, `contextOptionsOf`, `anchorPoint` (3 x 3 grid), `resolveFace`, `pickMedia`. `src/dimensions.js` (named dimension lines), `src/notice.js` (fidelity, non-contractual mention, fallback image) and `src/closures.js` (zip screens and sliding / fixed walls on the four faces of a pergola: `planClosures`, `faceSpan`) are pure too. The `accessory` family (`families/accessory.js`, `builders/accessory.js`) is placed by `placement`.
- `src/normalize.js`: shared field helpers (`num`, `oneOf`, `glazingOf`, defaults); throws `VisualError` naming the field.
- `src/colors.js`: RAL table, `resolveColor`, finishes, `VisualError`, warnings hook.
- `src/scene.js`: scene-graph description helpers (`box`, `group`, `ring`, `bicolorBar`, `extrusion`, `cylinder`, `sphere`, `decal`, `slabNode`...), `findAll`, `findWithWorld`, `boundsOf`. Units are millimetres; x right (exterior view), y up, z outwards. New primitive kinds need a case in `three-map.js` and a `size` / `position` (bounds) in the description.
- `src/extrude.js`: PURE mesh geometry of an `extrusion` (section swept along a member, mitred ends, smooth/sharp normals, two material groups split at a depth), of a `slab` (wall with an opening) and helpers (`roundedPolygon`, `triangulate`, `meshVolume`). Tested under node.
- `src/profiles.js`: cross-sections per material family (`pvc` / `alu` / `wood`, joinery sizes) and `frameRing` (four mitred members, `mitreAngle`). `src/hardware.js`: handles, hinges, weather drip from primitives.
- `src/builders/`: `window.js`, `rolling.js` (SHARED builder of the rolling products: box, guides, curtain, bottom bar, operation; `layoutOf` gives every coordinate and the `fit` the wall must provide), `shutter.js`, `screen.js`, `blind.js` (thin wrappers), `pergola.js`, `sliding-wall.js`, `door.js`, `gate.js` (pure: visual to description), `context.js` (wall, terrace), `index.js` (`buildVisual`, `buildScene`, component placement through `mount`).
- `src/patch.js`: `applyPatch` (RFC 6902, component paths by id), `diffVisual`. Dependency-free.
- `src/three-map.js`, `src/viewer.js`, `src/thumbnail.js`: the only files that import three.js and use the DOM; `src/index.js` is the public entry.
- `src/plugin.js`: the **viewer plugin** entry (`create3DPlugin()`: `supports`, `mount`, `thumbnail`, see README "Viewer plugin"); PURE helpers behind it: `src/framing.js` (camera framing of a bounding box, named views) and `src/tween.js` (numeric interpolation between two items). `scripts/build-plugin.sh` bundles it into `dist/` (committed; rebuild after any `src/` change).
- `src/ar.js` (AR anchor of a family, `.usdz` checker, `rel=ar` probe) and `src/views.js` (named camera poses): PURE. The viewer adds `flyTo`, `goToView`, `goToAngle`, `setAutoRotate`, `setLighting` (day / dusk) and `exportUSDZ` (clones the products into USDZ-safe meshes: standard materials only, one material per mesh). `simulator/animation.js` (PURE) finds what can move in an item and where it is at time t; `mountSimulator` plays it by sending the difference to the viewer (`play`).
- `simulator/`: the mini simulator (see "Simulator" below and in README). `item-model.js` (pure), `panels.js`, `simulator.js` (`mountSimulator`), page `index.html` + `main.js`, and the OPTIONAL demo producer `demo-configurator.js` + `tariff-source.js`, `controls.js`, `session.js` (the only files that use the reader). `items/`: bundled configured items (regenerate with `node scripts/make-sim-items.mjs`).
- `demo/`: static demo (`index.html`, `demo.js`), `thumbnails.html` and `plugin.html` (host pages using `dist/`); `examples/`: fictitious OQF-like results; `vendor/three/`: the three.js files the demo needs; `scripts/`: `serve.js` (static server), `shot.sh` (headless screenshot), `vendor.sh` (refresh `vendor/` from `node_modules`).
- `test/`: `node --test` suites. `docs/screenshots/`: images used by the README.

## Commands

```bash
node --test test/                 # all tests expected to pass (see the count in the output)
node scripts/serve.js             # demo on http://127.0.0.1:8123/demo/index.html ; simulator (also serves ../tools/reader and ../spec/examples, read only): /simulator/index.html ; common members (environment, dimension on focus, accessories, fallback): /demo/common.html
SIZE=1400,1000 sh scripts/shot.sh "example=pergola-2-posts&bare=1" out.png    # needs the server; uses installed Chrome (window >= 1200 x 800)
sh scripts/build-plugin.sh        # dist/oqf-3d-plugin.js (IIFE, window.OQF3D) + .esm.js; needs esbuild (see the script)
sh scripts/vendor.sh              # after changing the three version (npm install first); it also copies USDZExporter and fflate (used by the .usdz export)
```

## Contract of the simulator

**Input = an OQF configured item** (the result object of a reader: `visual`, `components`, optionally `lines`, `eco`, `measures`, `status`, `messages`). **Output = a 3D view** and optional panels. The simulator core (`../src`, `simulator/simulator.js`, `item-model.js`, `panels.js`) never needs the tariff and never imports the reader. The host computes the item and calls `sim.setItem(item)`; the simulator diffs with the previous item itself. Only the demo producer (`demo-configurator.js` and its three helpers) uses the reader, through the import-map name `@openquoteformat/reader/browser`.

## Adding a product family

1. `src/families/<name>.js`: write `normalize<Name>(visual, parent?)` (use `num`, `oneOf`, `glazingOf`, `resolveColor` from `normalize.js` / `colors.js`; throw `VisualError` naming the field; mark the result with `NORMALIZED`) and end the file with `registerFamily('<name>', { normalize, build, frontZ, camera, context })` (fields documented at the top of `src/registry.js`).
2. `src/builders/<name>.js`: a pure `build<Name>(normalised)` returning `{ materials, root, meta }` (no three.js). Tag nodes with `part` and put checkable facts in `meta`.
3. Add `import './<name>.js'` to `src/families/index.js`.
4. Tests in `test/builders.test.js` (dimensions, handedness signs, `meta`), and an item in `examples/` if useful.
5. Document the fields in `VISUAL-FIELDS.md`, and in the matching OQF profile (`spec/profiles/<name>.md`, "Visual descriptor") if it is a standard family.

A family registered by a host with `registerFamily` at run time works the same way (see `test/registry.test.js`). Components of an unregistered family are skipped with a warning; a root of an unregistered family throws a `VisualError`.

## Conventions

- **Builders stay pure**: a builder takes a visual and returns a plain-object description (`materials`, `root`, `meta`). No three.js, no DOM, no randomness. Anything a host or a test may want to check goes in `meta` or in `part` tags.
- Extrusion nodes keep their section as data, so a section can be shared between nodes (shutter slats share one array); the extrusion `position` is the centre of its bounds and its vertices are absolute in the parent frame. A bi-colour member uses `material` above the split depth and `material2` below it. Never put two coplanar faces of different parts side by side (z-fighting) and give shadow-sensitive thin parts a few tenths of a millimetre of air.
- The viewer rebuilds a product only when its serialised geometry changes; colours live in `description.materials` (never in node geometry) so material-only changes are cheap. Keep it that way.
- Dependencies: three.js only, pinned exactly (`0.170.0`). The disk is small: no extra runtime or dev dependencies, no bundler, no browser-automation package.
- ES modules, Node 22 or later, no build step. Comment non-obvious geometry (coordinates, pivots, signs).
- Left/right in visuals are as seen from the exterior (see `VISUAL-FIELDS.md`); a hinge or swing change needs a test on the sign.

## Rules

- English only: code, comments, messages, tests, docs.
- No real supplier or brand names, no names of existing commercial quoting software, no personal paths. Examples and test data are fictitious.
- Clean room: write from the OQF specification and the field list; do not copy code or code grammars from other visual generators.
- Every change keeps `node --test test/` green; a behaviour change needs a test. Look at screenshots (read the PNG) after a visual change.
- Licence: AGPL-3.0-only plus commercial (see README). Contributors sign off commits (`Signed-off-by`), see CONTRIBUTING.md. Local repository, no remote: do not push.
