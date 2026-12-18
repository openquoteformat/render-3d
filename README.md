# OpenQuote Format render-3d

`@openquoteformat/render-3d` draws simple, good-looking **procedural 3D models** of joinery and outdoor products (windows, roller shutters, pergolas, entrance doors, gates, furniture, bicycles, cars, garage doors, swing shutters, venetian blinds, awnings, insect screens) from the `visual` object of an **OpenQuote Format (OQF)** configured item. A configurator shows a believable preview that updates live when the customer changes an option.

It is not photo-realistic and not manufacturing geometry: it is a generic, **100 % procedural** model per product family (any dimension works, no artist models): frames and sashes are extrusions of a profile section with mitred corners (PVC, aluminium or wood section, chosen from `visual.material`), with a glazing bead, a double-glazing unit with a visible spacer, hinges, handles, a weather drip and a sill. A handful of normalised fields drive it (see [VISUAL-FIELDS.md](VISUAL-FIELDS.md)).

| PVC window, 2 sashes, exterior | PVC window, interior (levers, hinges) |
|---|---|
| ![pvc exterior](docs/screenshots/realism-pvc-window-exterior.png) | ![pvc interior](docs/screenshots/realism-pvc-window-interior.png) |
| **Aluminium window, 1 sash (slimmer profile, textured RAL 7016)** | **Same, sash open, seen from the inside** |
| ![alu](docs/screenshots/realism-alu-window.png) | ![alu open](docs/screenshots/realism-alu-window-open-interior.png) |
| **Window + roller shutter, half open (set in the reveal, curved slats, U guides)** | **Entrance door, glazed strip, pull bar** |
| ![shutter](docs/screenshots/realism-window-shutter-half-open.png) | ![door](docs/screenshots/realism-door-glazed-strip-bar.png) |
| **Pergola, 4 posts, perimeter LED** | |
| ![pergola](docs/screenshots/realism-pergola.png) | |

(All examples are fictitious. Older, pre-extrusion screenshots remain in `docs/screenshots/` without `realism-` prefix.)

## Use

```js
import { createViewer } from '@openquoteformat/render-3d';   // needs three@0.170.0 (import map or bundler)

const viewer = createViewer(document.getElementById('view'));
viewer.show(configuredItem);          // an OQF result ({visual, components}) or a bare visual
viewer.update([                       // RFC 6902 JSON Patch on the item
  { op: 'replace', path: '/visual/width', value: 1500 },
  { op: 'replace', path: '/components/shutter/0/visual/open', value: 0.3 },
]);
viewer.setView('interior');           // or 'exterior'
viewer.dispose();
```

- `show(x)` accepts a full configured item (uses `.visual` and recurses into `.components`) or a bare visual.
- `update(patch)` applies the patch to the current item and rebuilds **only the products whose geometry changed** (the root and each component instance are separate products). A colour or finish change keeps the geometry and only swaps materials. If the patch is invalid or the resulting visual is invalid, an error is thrown and nothing changes on screen.
- Also: `fit()`, `setCamera({azimuth, elevation, zoom, offset})` (`offset` in mm moves the look-at point), `getItem()`, `renderNow()`, `canvas`, `scene` (the three.js scene).
- Options: `createViewer(el, { background, context: true, shadows: true, view: 'exterior' })`. `context` draws a wall around windows and doors, a wall and a terrace for pergolas.
- Orbit controls, ACES tone mapping, sky environment, soft sun shadow, soft contact shadows (wall halo, foot of the wall, pergola posts), neutral gradient background, automatic framing to the product size.

### Pure parts (no WebGL, no DOM)

```js
import { buildScene, buildWindow, applyPatch, diffVisual, resolveColor } from '@openquoteformat/render-3d';

const description = buildWindow({ type: 'window/casement', width: 1200, height: 1400, leaves: [{ opening: 'casement', hinge: 'left' }] });
// -> { materials, root: { kind:'group', children:[ {kind:'extrusion'|'box'|'cylinder'|'sphere'|..., material, part}, ... ] }, meta: { leafCount, handleHeight, ... } }
```

The builders return plain objects (groups, boxes, extrusions with their section and mitre angles, cylinders, spheres, in millimetres), so dimensions, member lengths, mitre angles, number of leaves and hinges, handle height and style, hinge side, LED presence, number of posts, shutter open fraction and door hinge side are all unit-tested with `node --test`. Only `src/three-map.js` and `src/viewer.js` touch three.js.

`applyPatch(doc, ops)` and `diffVisual(a, b)` are dependency-free; `diffVisual` returns the patch that turns `a` into `b` (the demo form uses it).

## Supported products

| Family | Supports |
|---|---|
| `window` | 1 to 6 leaves (fixed, casement, tilt-turn, tilt, sliding), hinge side, leaf shown open, material `pvc` / `alu` / `wood` (profile sections), bi-colour frame (interior/exterior RAL + finish), double glazing (tint, gloss, frosted) with spacer, handle height / colour, visible hinges, bead, drip, muntins, exterior sill |
| `roller-shutter` | always in a wall opening (reveals, sill slab, placeholder window); mountings facade / reveal / integrated / interior, box kinds and shapes (box height, depth, radius, chamfer, or derived from the roll), roll direction, curved slats (alu / pvc), U guides, final rail, strap / crank / solar / motor on a chosen side, colours, open fraction; also as a component of a window |
| `screen`, `blind` | zip screen (facade / reveal / under a pergola beam, fabric openness) and interior roller blind (reveal / sash), on the same rolling builder |
| `pergola` | 2 posts (wall-mounted) or 4, size, structure and blade colours, blade angle 0 to 90, LED none / perimeter / blades with colour; closures on any of the four faces (`sides` or `placement.side`): zip screens side by side and sliding / fixed walls between the posts |
| `sliding-wall` | `sliding-wall`, `sliding-wall/fixed`: simple glazed panels on a top and a floor rail (number, open, stacking side); a closure of a pergola or alone |
| `gate` | `gate/swing` (1 or 2 leaves, equal or unequal, hinge side, inward / outward) and `gate/sliding` (slides left or right); infill bars / slats / solid / mesh / semi-open, straight or arched top, posts, motor, open state, colour; a pedestrian gate as a component |
| `furniture` | `furniture/kitchen-base` (doors, drawers, sink, worktop), `furniture/vanity` (basin, mirror, taps), `furniture/desk-bench` (2, 4 or 6 seats, screens, sit-stand), `furniture/wardrobe` (bays, sliding or hinged doors) |
| `bicycle` | `bicycle/city` (frame size, wheels, mudguards, panniers, dynamo, tyres) |
| `car` | `car/sedan` (a generic four-door saloon: trim, body paint gloss / metallic / matt, sunroof or panoramic roof, bi-tone roof, 16 to 19 inch wheels in four styles, halogen or LED lights, tinted windows, roof bars, towbar, mirrors, chrome trim) |
| `garage-door` | `garage-door/sectional` (panel design and finish, glazing, wicket, open) |
| `swing-shutter` | `swing-shutter/hinged` (1 to 4 leaves, boarded / louvred / mixed, bars, arched top, open) |
| `venetian-blind` | `venetian-blind/external` (slat profile, head rail, tilt, raised) |
| `awning` | `awning/folding-arm`, `awning/cassette` (housing, striped or plain fabric, valance, slope, open) |
| `insect-screen` | `insect-screen/fixed`, `insect-screen/pleated`, `insect-screen/roller` (mesh kinds, hinge, open) |
| `door` | hinge side, inward/outward swing and open state, panel styles `plain`, `grooves`, `glazed-strip`, `glazed-half`, material, glazing, interior/exterior colours, handle (`bar` or `lever`), lock rosette, 3 or 4 visible hinges, drip |

## Viewer plugin

`src/plugin.js` is the small contract a **host** (for example the OQF viewer) uses to put the 3D preview next to a configurator: a panel that follows every change, and thumbnails for product cards. It draws every registered family (window, roller shutter, pergola, door, gate, and what the host registers).

```js
// Self-contained bundle (three.js included, tree-shaken): <script src="oqf-3d-plugin.js"> exposes window.OQF3D
// ESM build: import { create3DPlugin } from './oqf-3d-plugin.esm.js'  (no import map needed)
const p = create3DPlugin();              // window.OQF3D is already one

p.supports(item)                         // true when the item's root type belongs to a registered family (never throws)
const h = p.mount(element, item, opts)   // 3D panel in `element` (it fills it); returns a handle
h.update(nextItem)                       // call on every configurator change
h.setView('interior')                    // or 'exterior'
h.dispose()
const png = await p.thumbnail(item, { width: 400, height: 300 })   // PNG data URL
```

| Call | Details |
|---|---|
| `supports(itemOrVisual)` | `item.visual.type` (or a bare visual's `type`) names a registered family. Use it to decide whether to show the 3D panel / thumbnail at all (the host keeps its photo fallback). |
| `mount(element, item, opts)` | `opts`: `view` (`exterior`), `background`, `context` (house wall / terrace / gate ground, default true), `shadows` (true), `tween` (ms, 250; 0 disables), `onError(err)` (errors during an animation; default `console.error`). Throws a `VisualError` (naming the field) when the item cannot be drawn. |
| `handle.update(nextItem)` | A complete configured item, not a patch: the plugin diffs it with what is on screen (JSON Patch) and rebuilds only the products that changed. If the two items differ only by numbers (width, height, `open`, blade angle...) the change is **animated** over `tween` ms; anything else (a colour, a type, a new component) is applied at once. A new `update` during an animation continues from the current picture. An invalid item throws a `VisualError` and the previous picture stays. |
| `handle.setView(v)`, `getItem()`, `snapshot()`, `viewer` | Exterior / interior camera; the item currently shown; a PNG of the frame; the underlying viewer (`fit`, `setCamera`, `setDimensions`). `exportGLTF` is not in the bundle (it rejects). |
| `thumbnail(item, opts)` | `opts`: `width` / `height` (256), `background` (default transparent; any CSS colour), `view` (`three-quarter` default, `front`, `interior`, `rear-three-quarter`: from behind, for vehicles), `timings` (object filled with ms per phase, for diagnostics). One shared offscreen renderer and no shadow map: build, render once, read, dispose. Calls are queued. Framing is computed from the bounding box (`src/framing.js`, tested): same 3/4 direction for every family, nothing cropped; free-standing products get a soft ground shadow. `disposeThumbnails()` releases the renderer. |
| `registerFamily`, `families` | Add a family at run time; the list of the registered ones. |

How a viewer plugs it in:

1. **Panel next to the configurator**: `if (p.supports(item)) handle = p.mount(panelEl, item)`; then in the configurator's change handler, `handle.update(computedItem)` with the item the reader just returned. Dispose the handle when the panel closes.
2. **Product cards**: for each product, build its default configured item (the reader with the default selections) and call `p.thumbnail(item, { width: 400, height: 300 })`; cache the data URL per product and tariff version. `demo/thumbnails.html` renders a grid this way; `demo/plugin.html` is a miniature host with a card list, a 3D panel and update buttons.
3. **Unsupported products** (`supports` false): keep the supplier photo.

Build: `sh scripts/build-plugin.sh` writes `dist/oqf-3d-plugin.js` (IIFE) and `dist/oqf-3d-plugin.esm.js` (needs esbuild: `$ESBUILD`, `esbuild` on the PATH, or `npm install esbuild` here). Both files are committed. Size: about 584 kB minified, 154 kB gzipped each; three.js is vendored under `vendor/three/` and only the used part is kept (the GLTF exporter is left out).

| Thumbnails (plugin, transparent background) | Gate in the plugin panel (double swing, arched) | Sliding gate |
|---|---|---|
| ![thumbnails](docs/screenshots/plugin-thumbnails.png) | ![gate](docs/screenshots/plugin-gate-swing.png) | ![sliding](docs/screenshots/plugin-gate-sliding.png) |

## Demo

```bash
npm install          # only to refresh vendor/ (three@0.170.0); the demo itself needs no install
node scripts/serve.js            # then open http://127.0.0.1:8123/demo/index.html
```

`demo/index.html` is a static page: viewer on the left, a control panel on the right (product, dimensions, RAL colours, leaves and opening, glazing gloss, handle height, posts, blade angle, LED mode, shutter, door hinge / swing / panel). Every change builds the new item and sends the **diff** to `viewer.update()`; the last patch is displayed. A local copy of three.js sits in `vendor/` (import map, no CDN). Presets live in [examples/](examples/). URL parameters for scripted use: `example=<file name>`, `view=interior`, `open=0.6`, `az=0.5&el=0.2&zoom=1&off=dx,dy,dz` (mm), `patch=<url-encoded JSON patch>`, `bare=1` (only the 3D view), `item=<url-encoded JSON>` (show this item instead), `nocontext=1` (no wall), `noshadow=1`, `hide=<name prefixes>` (hide meshes, for debugging).

`demo/common.html` shows the common members of `visual` (OQF 12.1.1): a house wall built from `environment` and the dimension layers, pergola accessories placed by `placement` (a glTF model, with its image as fallback), a road support, `fidelity`, and an item of an unknown family drawn as its image with the non-contractual mention (`?locale=fr` for French). Click in a dimension field: the line of that dimension (`viewer.showDimension(name)`) appears in the 3D view. Fields and precedence rules: [VISUAL-FIELDS.md](VISUAL-FIELDS.md), "Common members".

Screenshots: with the server running, `SIZE=1400,1000 sh scripts/shot.sh "example=pergola-2-posts&bare=1" out.png` (installed Chrome, headless, software GL; use a window of at least 1200 x 800, smaller ones clip the canvas).

## Simulator

A mini 3D simulator in [simulator/](simulator/): **input = an OQF configured item, output = a 3D view** (plus price excl. tax, eco-contribution per scheme, measures and messages, drawn from the same JSON when present). The 3D side never needs the tariff: the host (a configurator) computes the item with its reader and hands it over.

```bash
node scripts/serve.js                  # serves this repository, plus ../tools/reader and ../spec/examples read only (the page reaches them by relative URLs)
# open http://127.0.0.1:8123/simulator/index.html
# or: node scripts/serve.js 8123 ..    # serve the WORKSPACE root, then open /render-3d/simulator/index.html
```

The page has a JSON box (paste, edit, drop a `.json` file, or pick a bundled item: the view re-renders as you type), a house context toggle (wall with a roof edge; for pergolas a terrace and walls on the back / left / right sides with a wall colour), exterior / interior views, dimension lines, *Save image* (PNG) and glTF export. A second tab, the **demo configurator**, loads a tariff (bundled examples, a `tariff.json`, or a dropped package folder), shows the range tree, generates the option controls from the reader's result (choices with their allowed values, numbers with limits, hidden controls left out, collapsible controls for components), shows the product description with a variant selector (`default`, `simple`, `detailed`, `factory`, `supplier`) and feeds every new item to the simulator. It is optional: it is the only part that uses the reader.

### Embedding: `mountSimulator`

```js
import { mountSimulator } from '@openquoteformat/render-3d/simulator';   // or ./simulator/simulator.js

const sim = mountSimulator(document.getElementById('sim'), {
  item,                 // optional first configured item
  view: 'exterior',     // 'interior'
  context: true,        // house context
  dimensions: false,    // dimension lines
  panels: true,         // price / eco / measures under the view (or panelsElement: another element)
  toolbar: true,        // buttons inside the view
  animate: true,        // 400 ms tween of `open` and `bladeAngle` changes
  currency: 'EUR',      // shown after amounts (an item does not carry it)
});

sim.setItem(nextItem);            // first call: full draw; later calls: diff, only what changed is rebuilt
sim.getItem();                    // copy of the last item
sim.setView('interior');
sim.setContext(true);             // or false, or { on, walls: ['back', 'left'], wallColor: '#b5523b' }
sim.setDimensions(true);
sim.snapshot();                   // PNG data URL
await sim.exportGLTF();           // ArrayBuffer (.glb) of the products, house excluded
sim.dispose();
```

Presentation features (a second toolbar row in the view, `showcase: true` by default; `topbar: false` hides the first row; `labels: { play: 'Animer', ... }` translates the buttons; `background`, `groundColor`, `deckColor` tune the colours of the scene):

```js
sim.goToView('front');            // smooth flight to 'three-quarter' | 'front' | 'side' | 'top' | 'eye' (a person standing, eyes at 1.65 m)
sim.goToAngle({ azimuth: -0.9, elevation: 0.2, margin: 1.5 });
sim.play(true);                   // louvres tilt, zip screens go up and come back, a sliding wall opens and closes (sim.play(false) restores the item)
sim.setAutoRotate(true);          // slow turntable; touching the view stops it
sim.setLighting('dusk');          // evening: blended over 0.9 s ('day' to come back); LEDs of the product glow
const usdz = await sim.exportUSDZ();   // Uint8Array for AR Quick Look (pergola anchored on the floor, screen / shutter / window on a wall)
```

`play` only moves what the item can move: `bladeAngle` of a pergola with louvres, `open` of screens, roller shutters, blinds, awnings, sliding walls and a few other families (`animation.js`, pure and tested). On iPhone and iPad the toolbar shows a real `<a rel="ar" href="blob:...usdz">` link (**View at home (AR)**) kept up to date after each change; elsewhere a button downloads the `.usdz`. The glTF button exports a `.glb`. The exports are a still of the current state (no animation inside the files) and leave the house context and the ground out.

URL parameters of `simulator/index.html`: `?tariff=<url of a tariff.json>&product=<id>` opens that tariff (and product) in the demo configurator at once; `item`, `view`, `house`, `dims`, `walls`, `wall`, `tab` as before.

The host owns the state; the simulator calls nothing back. `setItem` throws (and shows the message in the view) when the item cannot be drawn, for example an unknown `visual.type` at the root. The page needs the import map of `simulator/index.html`: `three`, `three/addons/`, and, for the demo configurator only, `@openquoteformat/reader/browser` (the browser-safe entry of `@openquoteformat/reader`, `tools/reader/src/browser.js`; the other entry needs `node:fs`). In this workspace the map points to relative paths; once published, point it to the npm packages (or a CDN copy) and import `createViewer` from `@openquoteformat/render-3d`.

### Adding a product family

One file `src/families/<name>.js` that ends with `registerFamily('<name>', { normalize, build, frontZ, camera, context })`, a pure builder, tests, and the fields in `VISUAL-FIELDS.md` (steps in `AGENTS.md`). The core, the viewer and the simulator use the registry, so nothing else changes. `registerFamily` is exported, so a host can add a family at run time.

### Next steps (ideas, not built)

- Realism of joinery, next level: per-supplier profile sections (the section list is data: `src/profiles.js`), glazing bars with real sections, handles per model, frames set back in the reveal with an outside window board, rain-water details; Uw and acoustic values as OQF `measures`.
- A photo of the customer's house as the background, with position and scale handles; sun position and orientation; a shareable configuration code.
- Per-bay options on pergolas (several bays on one side with posts between, LED strips per side): they need new profile members. Closures (screens, walls) on the four sides are drawn.
- Viewer: orbit is horizontal-only for walled products (joinery) and free for pergolas. The USDZ / GLB files are a still (moving parts are not animated inside the files: that needs named pivot groups per product).

## Tests

```bash
node --test test/        # 214 tests: AR anchor and .usdz check, named views, what moves and when, pergola roof kinds, terrace colour, pergola closures on four sides, sliding wall, car family, gate family, camera framing and tween, plugin contract, extrusion geometry, joinery builders, registry, patch/diff, colours, validation, examples, simulator item model and demo producer
```

## Limits and next steps

- Generic geometry only: one profile family per material (not per supplier); `supplier` / `model` do not change the shape. Hardware is simple and clean, not a catalogue model.
- Glass is two thin physical panes with a spacer and a reflection of a sky environment; there is no refraction and "through" a window you see a flat gradient room (from the inside, the outdoors).
- Wall and terrace are placeholders (one slab with an opening, a roof edge). A later step is to place products in a house (several openings, one wall), driven by the same `components` and `mount` mechanism.
- Not yet drawn: pergola side screens, door letterboxes and thresholds in detail, window cills inside, texture on shutter slats, hinges on the exterior of an inward door (they are drawn on the swing side).
- No WebGL fallback (a photo fallback is the host's job). Thumbnails need a DOM canvas (not a worker).
- Gate: straight and arched tops only; no gate hardware detail (locks, hinges are simple pins), the sliding leaf has no fence section where it parks.

## Licence

Dual licence: **AGPL-3.0-only** ([LICENSE](LICENSE)) and a **commercial licence** for organisations that want to use the code in closed-source products or services ([COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md)). Contributions require a `Signed-off-by` line, see [CONTRIBUTING.md](CONTRIBUTING.md). three.js (MIT) is vendored under `vendor/three/` with its licence.

The OpenQuote Format specification is separate and free to implement (see the `spec` repository). For AI coding agents: read [AGENTS.md](AGENTS.md).
