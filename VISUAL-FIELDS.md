# Normalised `visual` fields

These are the fields `render-3d` reads from the `visual` object of an OQF configured item. They are a proposal for the future OQF product profiles: every product family below would get a profile that lists exactly these fields.

Unknown fields are ignored (so a supplier may add its own); invalid values throw a `VisualError` that names the field.

## Conventions

- **Units**: millimetres for every length, degrees for `bladeAngle`, fractions 0..1 for `open`.
- **Left / right** are always as seen from the **exterior**, facing the product (the viewer's left is `"left"`). A visual may set `"handedness": "interior"` to give left/right as seen from the interior instead; the renderer mirrors the leaf order and the hinge sides. (Window leaves are listed left to right in the same frame.)
- **Axes** of the scene description (internal, see `src/scene.js`): x to the right (exterior view), y up, z towards the exterior.
- **Colour**: `{ "ral": "7016" }` or `{ "hex": "#383e42" }`, plus an optional `finish`: `matt` | `satin` (default) | `gloss` | `textured` | `wood` | `metallic` (metallic paint: metalness, clear coat and fine flakes; made for the car body). The shorthand strings `"ral:7016"` and `"#383e42"` are accepted. RAL values come from a small table of about 55 common RAL Classic colours (approximate sRGB, see `src/colors.js`); an unknown RAL gives a neutral grey and a console warning.
- **Fidelity**: the renderer draws a *generic* model from these fields. `supplier` and `model` are carried along but not used to change the geometry.

## Adding a family

A family is one file `src/families/<name>.js` (normaliser + `registerFamily`) plus a pure builder, tests, and a section in this file. The registry fields are described at the top of `src/registry.js`; the steps are in `AGENTS.md`, "Adding a product family". The first segment of `visual.type` is the registry name.

## Common

| Field | Type | Notes |
|---|---|---|
| `type` | string | Hierarchical path. The first segment selects the registered family: `window`, `roller-shutter`, `screen`, `blind`, `pergola`, `door`, `gate`, `furniture`, `bicycle`, `car`, `garage-door`, `swing-shutter`, `venetian-blind`, `awning`, `insect-screen`, `accessory`, `sliding-wall` (built in; a host may register more). The rest is a free sub-type (`window/casement`, `roller-shutter/renovation`, `pergola/bioclimatic`, `door/entrance`, `gate/swing`, `furniture/kitchen-base`, `bicycle/city`, `car/sedan`, `awning/cassette`). Unknown first segment: error. |
| `supplier`, `model` | string | Optional, informational. |
| `sill` | number | Height of the product bottom above the ground (window, roller-shutter: default 900; door: 0). |
| `mount` | string | Only on a component, see below. |

### Common members (OQF 0.1, sections 12.1 and 12.1.1)

All optional, valid on **every** family. They complete the profile members; where a profile already has the name (`width`, `height`, `mounting`, a door's `opening`), **the profile member prevails** and the common one is only a fallback. An invalid optional member is dropped with a warning (the rest is drawn); an invalid `fidelity` is dropped the same way (a validator refuses it, the renderer stays tolerant).

| Field | Type | Notes |
|---|---|---|
| `fidelity` | `realistic` `similar` `example` | What the author guarantees (reserved member). Absent = nothing declared. Exposed as `viewer.fidelity` / `buildScene(...).common.fidelity`. An `example` carries the non-contractual mention, see "Fidelity and fallback" below. |
| `environment` | object | What the product is set in, see below. |
| `opening`, `ordered`, `overall` | `{ width, height, depth? }` mm | The three layers of dimensions. `ordered` gives `width` / `height` / `depth` when the visual has none of its own (the geometry uses it); `opening` sizes the hole in the wall of the context (never smaller than the product); `overall` and the others are only shown as dimension lines. `opening` is read only when it is an object (a door's `opening` is the text `inward` / `outward`; a gate's is a text too). Nothing is guessed from another layer. |
| `placement` | `{ anchor?, side? }` | Read by `accessory` (below), the only family placed by it: `anchor` is one of the nine places `top-left` `top` `top-right` `left` `center` `right` `bottom-left` `bottom` `bottom-right`, seen from outside the face; `side` is the side named as in the entry. |
| `sides` | `{ <name>: [items] }` or `{ <name>: { face?, items } }` | Sides named as the author names them (`L1`, `W2`...). Each item is a visual (for instance `{ "type": "accessory/light", "placement": { "anchor": "top" } }`) drawn on that side. `face` (`front` `back` `left` `right` `top` `bottom`, renderer convention) says which face of the product the name stands for; without it a name that is not itself a face word is drawn on the **front** (and `meta.sideKnown` is `false`). On a **pergola** the items that are zip screens or sliding / fixed walls (and the components with a `placement.side`) are drawn as closures between the posts of that face, see "Closures of a pergola". |
| `media` | `[{ path, role?, fallback?, label? }]` | As in the format (section 2.4). Paths that start with `/` or contain `..` are ignored. |

`environment` (all members optional, lengths in mm):

| Member | Effect |
|---|---|
| `support` | `house` (wall with a roof edge; a pergola stands against its back wall), `wall` and `window-opening` (wall without roof edge), `terrace` (the deck of a pergola; a deck slab under other products), `ground`, `road`, `roof` (a flat slab with a few marks, for any family: simple repli). Any other word is ignored. Without it the family's own context is drawn. |
| `reveals` | `{ left, right }`: wall beside the hole (replaces the 1400 mm default margin). |
| `lintel` | Wall above the hole (default 450). |
| `depth` | Thickness of the wall (default 200; a shutter box in the hole can ask for more, the larger wins). |
| `mounting` | Fills the profile's `mounting` when the visual has none (`facade`, `reveal` for rolling products). |
| `wallFinish` | Colour of the wall render (`{ ral }`, `{ hex }`, optional `finish`). |

Precedence with the options of the viewer: the `context` option of `createViewer` / `setContext` (`wallColor`, `walls`, ...) **prevails** over the `environment`; `setContext(false)` draws no environment at all.

`accessory` is a family (`accessory/motor`, `accessory/light`, `accessory/sensor`, `accessory/heater` (a radiant bar, 900 x 70 x 60 mm by default, with an element that glows in the evening lighting), `accessory/generic`) for small things put on a product. It is a component of the product (`mount` is not used: `placement` positions it) or an item of `sides`.

| Field | Type | Default | Notes |
|---|---|---|---|
| `size` | `{ width, height, depth }` mm | per kind (motor 90 x 90 x 160, light 80 x 80 x 70, sensor 60 x 60 x 45) | `depth` goes outwards from the face. `width` / `height` / `depth` at the top level are accepted too. |
| `color` | colour | silver, metallic | |
| `placement` | as above | `center`, `front` | The accessory is drawn with its back on the face, at the anchor; `offset: [x, y, z]` still applies on top. |
| `media` | as above | none | `role: "model"`: a glTF file (`.gltf` / `.glb`, in metres) fitted in `size` and drawn instead of the generic shape; if it is missing or cannot be loaded, the `fallback` image (a plane at the anchor, marked non-contractual); if there is none, the generic shape stays. |

#### Dimension lines

`viewer.showDimension(name)` draws the line of one dimension (a line with ticks and a label) and `viewer.hideDimension()` removes it; a host calls them when a field takes and loses the focus. `name` is `<layer>.<axis>` (`opening.width`, `ordered.height`, `overall.depth`...), `<axis>` alone (the ordered one), or a bare layer (its width and height). The value is the one the visual gives; for `ordered` and `overall` the drawn size is the fallback; `opening` without a value gives nothing. `viewer.dimensionNames()` lists what the current item can show. The pure functions `dimensionLine` / `dimensionLines` are exported. The line follows the item while it is edited.

#### Fidelity and fallback

- `viewer.fidelity` is the declared value (or `null`); `viewer.notice` is `{ fidelity, nonContractual, reason, text }`.
- The mention is shown (a small badge, unless the option `notice: false`) when the visual is an `example`, or when an image stands for the drawing: the whole item (family this renderer does not know, or a drawing that fails, with a `photo` or a model `fallback` in `item.media` or `visual.media`), or an accessory whose model is missing. `realistic`, `similar` and no declaration show nothing.
- The text is the option `notice` (a string, or `{ en, fr, ... }`); the default is English `Not contractual`; with `locale: 'fr'` it is `Image non contractuelle`. Without an image to show, an unknown family still throws a `VisualError`.
- `resolveMedia(path)` or `mediaBase` tell where the `media` paths point to (default: the path as it is).

## window

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | required | Outer frame size (300..6000 / 300..4000). |
| `leaves` | array 1..6 | one leaf from the sub-type | Left to right. Each: `{ opening, hinge, open?, mode? }`. |
| `leaves[].opening` | `fixed` `casement` `tilt-turn` `tilt` `sliding` | `fixed` | |
| `leaves[].hinge` | `left` `right` | `left` | For `sliding`: the side the leaf slides to. |
| `leaves[].open` | 0..1 | 0 | Shows the leaf open: casement swings inwards (up to 75 degrees), tilt tilts the top inwards (up to 15 degrees), sliding slides. |
| `leaves[].mode` | `turn` `tilt` | `tilt` for tilt-turn/tilt | Which position of a tilt-turn leaf `open` shows. |
| `interiorColor`, `exteriorColor` | colour | RAL 9016 | Bi-colour joinery: each face has its colour. |
| `glazing` | `{ tint?, gloss, frosted? }` | gloss 0.7 | `tint` is a colour, `gloss` 0..1 (reflection), `frosted` makes the pane milky. Drawn as a double-glazing unit: two panes (the inner one a little less reflective) and a dark spacer bar visible at the edge. |
| `material` | `pvc` `alu` `wood` | `pvc` | Profile family of frame and sashes (see "Profiles" below): `pvc` thick with rounded edges and a rounded glazing bead, `alu` slim with crisp edges, `wood` deep with chamfers. |
| `handle` | `{ height, color?, style? }` | middle of the window | `height` in mm from the window bottom; lever (rosette, spindle, rounded lever) on the interior face of every operable leaf, opposite to the hinge. Default colour white on `pvc`, silver (metal) on `alu` / `wood`; a given colour is drawn as satin metal. `style`: `lever` (only value drawn on windows). |
| `hinges` | boolean | `true` | Visible hinges on the interior side of turning leaves (2 on a sash shorter than 1250 mm, else 3), same colour as the handle. `false` hides them. Not drawn on fixed lights, `tilt` and sliding leaves. |
| `muntins` | `{ rows, cols }` | none | Glazing bars, applied to every leaf. |

## roller-shutter

A roller shutter is **always drawn in a wall opening** (bay): the wall with its reveals (tableaux), the sill slab (appui) below and a window set back in the opening. A shutter that is a component of a window reuses the window and its opening (the window stays put, the façade plane moves forward of it by the depth the mounting needs); a shutter alone gets a wall and a placeholder window (frame and glass) of the same size. It is never drawn free-standing. The geometry is shared with the zip screen and the interior blind (`src/builders/rolling.js`).

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | Width and height of the **opening** the shutter covers (not the box). |
| `mounting` | `facade` `reveal` `integrated` `interior` | from the box kind | `facade`: box on the façade above the opening, guides on the façade either side of the opening, slats in front of it. `reveal` (« sous linteau / en tableau », the usual renovation fit): box under the lintel inside the reveals, flush with the façade, guides fixed in the reveals from the box to the sill, slats between them. `integrated` (monobloc / tunnel box on the window head): box on the head of the window frame inside the opening (the opening is taller by the box), guides on the window frame, the box shows as a strip above the window. `interior` (traditional inside box): no box outside, only slats and guides in the outer reveals; the box is on the room side above the window. Default by `box.kind`: `renovation` gives `reveal`, `integrated` gives `integrated`, `external` and `plaster` give `facade`. |
| `box` | `{ kind, shape, size, height, depth, radius, chamfer, color }` | `external`, `round`, derived size, RAL 9016 | `kind`: `external`, `renovation`, `integrated`, `plaster` (« à crépir »: a facade box rendered over: a thin render skin in the colour of the wall render with a dark slot where the slats leave; no end caps; `shape` `square` or `chamfered` only). The sub-type (`roller-shutter/renovation`) gives the kind when `box.kind` is absent. `shape` is the section seen from the side, the curtain leaving at the bottom: `round` (« rond »: large quarter-round on the top front, default), `chamfered` (« pan coupé »: top-front corner cut at 45°), `square` (« droit »), `rounded` (« 1/4 de rond »: quarter-round on the bottom-front edge, smaller radius, half the box height), `half-round` (semicircular front). `box.size` (mm, 80 to 400) sets height and depth together; `box.height` and `box.depth` (mm, 20 to 400) override it each; absent, the height is the smallest standard size (137, 150, 165, 180, 205, 250) that holds the **roll** (core 60 mm plus the curtain wound on it, from the opening height and the slat thickness, plus 12 mm of play), and the depth equals the height. `box.radius` (mm) sets the corner radius of `round` / `rounded`, `box.chamfer` (mm) the legs of the `chamfered` cut; both are clamped to the box. The box is as wide as the opening in a reveal, as the opening plus two guides on a façade; the end caps (joues) follow the section, in the guide colour. |
| `rollDirection` | `exterior` `interior` | `exterior` | Where the curtain leaves the box: at the front (exterior roll) or at the back (interior roll, which keeps the curtain nearer to the window and frees the sill ledge). It moves the curtain plane within the guides (the slot of the channel follows). |
| `slat` | `{ material, height }` | `alu`, 40 (alu) or 50 (pvc) | `alu`: double-wall slat, 8.5 mm thick with a curved profile; `pvc`: thicker, flatter. `height` (30..70 mm) is the visible height (the pitch). Ventilation slits are not drawn. |
| `slatColor`, `guideColor`, `finalRailColor` | colour | RAL 9016 (`finalRailColor`: the guide colour) | Box (`box.color`), slats, guides and final rail may each have their own colour. Guides are U channels with return lips: 24 deep by 50 wide when fixed in a reveal, 45 wide by 44 on a façade or a window frame; the slats engage 17 mm in them. The final rail (« lame finale ») is a flat bar 45 x 15 mm with a rubber seal under it. |
| `open` | 0..1 | 0 | Fraction of the opening **uncovered** (0 = fully down on the sill, 1 = fully up). The bottom of the curtain moves up; nothing is drawn below it. |
| `operation` | `strap` `crank` `motor` `solar` | `motor` | `strap`: a strap winder plate and its strap on the interior wall beside the window (interior view). `crank`: the crank exit (rosette, joint, rod and grip) on the interior wall. `solar`: a small panel on the front of the box (exterior; not on an `interior` box). `motor`: nothing drawn. |
| `operationSide` | `left` `right` | `right` | Side of the fittings, as seen from the exterior. |

## pergola

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `depth`, `height` | mm | required | Footprint and height of the top of the structure. |
| `posts` | `2` or `4` | 4 | 2 = wall-mounted on the back side (posts at the front). |
| `structureColor`, `bladeColor` | colour | RAL 7016 | |
| `roof` | `louvres` `fabric` `panel` | from the subtype | `louvres` (default; `bladeAngle` tilts them), `fabric` for `pergola/retractable` and `pergola/folding` (a stretched canvas with cross bars), `panel` for `pergola/fixed-roof` (a translucent panel with glazing bars). With `fabric` or `panel` there is no louvre (`meta.bladeCount` 0). |
| `bladeAngle` | 0..90 | 0 | 0 = closed, 90 = vertical. |
| `led` | `none` `perimeter` `blades` `all` | `none` | LED strips: round the inside of the beams (`perimeter`), under each louvre (`blades`) or both (`all`). `ledColor`: hex or colour, default warm white. By day the strips are dim; in the evening lighting (`setLighting('dusk')`) they glow, with a soft halo under the roof and a pool of light on the ground. |
| `ledCycle` | boolean | `false` | The LEDs go slowly through all the hues (one turn in 24 s) instead of keeping `ledColor`: RGB light. |
| `spots` | integer 0..200 | `0` | Recessed spots in the front beam; up to 12 are drawn, evenly spaced, each with a halo in the evening. They light the terrace like the strips (`meta.hasLed`). |
| `midPosts` | integer 0..6 | `0` | Intermediate posts across the front face, evenly spaced between the corner posts. |
| `roofColor` | colour | ivory (fabric roof), blue-grey glass (panel roof) | Colour of the `fabric` or `panel` roof sheet; a louvre roof takes `bladeColor`. |

### Closures of a pergola (zip screens, sliding and fixed walls)

A pergola has four faces: `front` (+z), `back`, `left`, `right`, as seen from the exterior. The sides are named by the author in `sides` (`L1`, `L2`, `W1`, `W2`...) and each says its `face` (`{ "L1": { "face": "left" } }`). A closure is a product of the family `screen` (a zip screen, `mounting: "beam"`) or `sliding-wall`, given either as a **component** whose `placement.side` is the name of the side, or as an **item** of that side's `items`. It is drawn between the two posts of the face, under the beam, turned to look outwards:

- **Width**: the clear span between the posts (`width` minus 240 mm on the front and back, `depth` minus 240 mm on the left and right; on a wall-mounted pergola, 2 posts, a lateral face runs from the front post to the wall). A `width` that is larger (a tariff that gives the whole side) is shrunk to the span; a smaller one is kept, centred (`placement.anchor` `left` / `right` of the first closure puts the group at that end).
- **Height**: at most `height` minus 190 mm (under the beam). A screen shorter than that hangs from the beam; a wall stands on the floor.
- **Several closures on one face** (a zip screen with a door profile, two screens side by side, a screen next to a wall) are laid side by side from left to right as seen from outside, in the order given. A missing width takes an equal share of what the others leave; widths that together exceed the span shrink in proportion.
- A name that is neither a face word nor given a `face` is drawn on the front, with `meta.placed.sideKnown` = `false`. Without `placement.side`, the legacy `mount` (`front` by default, `back`, `left`, `right`) picks the face.
- `meta.placed` of the closure: `{ face, side, sideKnown, width, height, requestedWidth, requestedHeight, index, count }`.

## sliding-wall

A wall of simple glazed panels (aluminium frame, one pane) on a top rail and a floor rail. `sliding-wall` (also `sliding-wall/glass`): panels hang in two lanes and overlap by 60 mm; `sliding-wall/fixed`: panels edge to edge in one lane, never moving. As a closure of a pergola it takes the width and height of its face (see above); alone, `width` and `height` are required.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | pergola: the clear size of the face | Width 300 to 8000, height 500 to 4500. |
| `panels` | 1..8 | 2 (sliding), 1 (fixed) | Number of panels. |
| `open` | 0..1 | 0 | Sliding only: 0 = closed, 1 = all the panels pushed to the stacking side (staggered). |
| `stack` | `left` `right` | `right` | Where the panels pile up when opened, as seen from outside. |
| `frameColor` | colour | RAL 7016 | Rails and panel frames (`structureColor` is read as well). |
| `glazing` | as window | | Tint, `gloss`, `frosted` of the panes. |

`meta`: `width`, `height`, `panels`, `panelWidth`, `panelHeight`, `fixed`, `open`, `stack`, `positions` (x of the centre of each panel).

## door

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | required | Outer frame size. |
| `hinge` | `left` `right` | `left` | As seen from the exterior. |
| `opening` | `inward` `outward` | `inward` | Swing direction. `open` (0..1) shows the leaf open (up to 85 degrees). |
| `panel` | string | `plain` | Style keyword among `plain`, `grooves`, `glazed-strip`, `glazed-half`; any other text (a model name) draws `plain`. |
| `interiorColor`, `exteriorColor` | colour | RAL 9016 / RAL 7016 | |
| `glazing` | as window | | Used by the glazed panels. |
| `material` | `pvc` `alu` `wood` | `alu` | Profile family of the frame and the leaf ring, as for windows (deeper and wider sections). |
| `handle` | `{ height, color?, style? }` | 1050, `bar` | Opposite to the hinge. `style`: `bar` (pull bar on two stand-offs outside, with a lock rosette below) or `lever` (lever on a long plate outside); the inside always has a lever on a plate. Colour as for windows. |
| `hinges` | boolean | `true` | Visible hinges on the swing side (inside for `inward`, outside for `outward`): 3, or 4 on a door taller than 2250 mm. `false` hides them. |

## furniture

Sub-types `kitchen-base`, `vanity`, `desk-bench`, `wardrobe` (unknown sub-type: error). Wall furniture stands against the wall at z = 0 (front towards +z) on a floor at y = 0; the interior context draws the floor (and the wall for kitchen, vanity, wardrobe). Textures (wood, stone, tile, parquet, leather, fabric) are generated by code. `meta` carries the sizes and counts; parts are tagged (`carcass`, `front`, `handle`, `worktop`, `basin`, `tap`, `mirror`, `leg`, `desk-top`, ...).

| Sub-type | Field | Type | Default | Notes |
|---|---|---|---|---|
| all | `width` | mm | required | `kitchen-base` 300..1200, `vanity` 400..2000, `wardrobe` 600..6000, `desk-bench`: see `deskWidth`. |
| `kitchen-base` | `height`, `depth`, `plinth` | mm | 720, 560, 100 | |
| | `layout` | `doors` `drawers3` `drawer_door` `sink` | from `drawers` | `drawers` 0, 1 or 3 is the shorthand. |
| | `doors` | 1 or 2 | 1 | |
| | `carcassColor`, `frontColor` | colour | white, light grey | |
| | `handle` | `bar` `knob` `gola` | `bar` | |
| | `worktop` | `{ present, thickness, color, sink }` | present, 30 mm | `sink` defaults to true for the `sink` layout. |
| `vanity` | `height`, `depth` | mm | 500, 460 | |
| | `mount` | `wall` `floor` | `wall` | |
| | `drawers` | 1 or 2 | 1 | `carcassColor`, `frontColor` (oak), `handle` as above. |
| | `basin` | `{ kind, count, color }` | ceramic, 1 | `kind`: `ceramic` `solid` `none`. |
| | `mirror` | `{ kind, width, height, led }` | none | `kind`: `none` `mirror` `cabinet`. |
| | `taps` | `{ count, color }` | 1, chrome | `count` 0, 1 or 2. |
| `desk-bench` | `seats` | 2, 4, 6 | 4 | `desks[]`: `{ present, power }` per seat. |
| | `deskWidth`, `deskDepth`, `height` | mm | 1400, 700, 740 | |
| | `topColor`, `frameColor` | colour | oak, graphite | |
| | `screens` | `{ count, height, color }` | 0 | Privacy screens between seats, `count` 0..3. |
| | `electric` | boolean | false | Sit-stand telescopic legs and keypad. |
| | `pedestals`, `pedestalColor` | 0..6, colour | 0 | |
| `wardrobe` | `height`, `depth` | mm | 2400, 600 | |
| | `bays` | array of `{ kind }` | hanging, shelves, drawers, hanging | `kind`: `none` `shelves` `hanging` `drawers`; at most 8. |
| | `doors` | `none` `sliding` `hinged` | `none` | |
| | `carcassColor`, `doorColor` | colour | | `mirrorDoors`, `led` (booleans). |

## bicycle

`bicycle/city` (also `bicycle/race`). The bicycle faces +x, drive side at +z, wheels on the floor at y = 0; the context is a floor only. Procedural geometry: frame tubes, tori for tyres and rims, spokes, hubs, cassette, chainring, chain, saddle, bars, mudguards, rack, panniers, dynamo lamps. `width`, `height`, `depth` are not read (the size follows the frame).

| Field | Type | Default | Notes |
|---|---|---|---|
| `usage` | `city` `race` | from the sub-type | `race` has drop bars and no mudguards. |
| `frameSize` | `s` `m` `l` | `m` | |
| `wheelDiameter` | 26 or 28 | 28 | Inches. |
| `color` | colour | blue, gloss | Frame and forks. |
| `mudguards` | boolean | true | City only. |
| `panniers` | 0, 1, 2 | 0 | Drawn with a rear rack. |
| `rim` | `alu` `carbon` | `alu` | |
| `dynamo` | boolean | false | Hub dynamo, front lamp and tail light. |
| `tyre` | `road` `touring` `studded` | `touring` (`road` for race) | Different tread textures. |

## car

`car/sedan`: a generic, fictitious four-door saloon (4600 x 1820 x 1450 mm body, wheelbase 2750 mm, no brand, no badge, no recognisable grille). It heads towards +x, its right side is at +z, the wheels stand on the floor at y = 0; the default view is a three-quarter view of the front and the right side, the second view (`interior`, or the thumbnail view `rear-three-quarter`) is a three-quarter view of the rear. The context is an asphalt floor with contact shadows (no wall). `width`, `height`, `depth` are not read.

The paint work is built from side profiles (the silhouette in the x-y plane) swept across the width in thin slices with rounded shoulders; the glass house, the pillars, the roof, the wheels (flat-sided tyre of constant 650 mm outer diameter, rim, brake disc and caliper, spokes), lights, mirrors, handles and shut lines are procedural too. Every member is optional. A tariff may send a colour member as `{ "hex": null }` and numbers or enumerations as `null`: that means "no value" (the default below applies).

| Field | Type | Default | Notes |
|---|---|---|---|
| `trim` | `essential` `medium` `premium` | `medium` | Black sills and handles (essential), body-coloured handles (medium), bright handles, sill strip, grille bar and fog lights (premium). Also sets the defaults of `wheels` and `headlights`. |
| `bodyColor` | `{ hex, finish }` | grey, `gloss` | `finish`: `gloss` (clear coat), `metallic` (metallic paint with flakes), `matt`. |
| `roof` | `standard` `sunroof` `panoramic` | `standard` | `sunroof`: a small dark glass panel; `panoramic`: a large one (the frame stays in body or roof colour). |
| `roofColor` | `{ hex }` or null | body colour | Bi-tone roof; `{ "hex": null }` = the body colour. |
| `wheels` | `{ diameter, style, color }` | 16 / `steel-cover` (essential), 17 / `alloy-5` (medium), 18 / `alloy-twin` (premium) | `diameter`: 16 17 18 19 (inches: the rim grows, the tyre section shrinks, the outer diameter stays 650 mm). `style`: `steel-cover` (plastic wheel cover), `alloy-5`, `alloy-twin` (five pairs of spokes), `alloy-sport` (fourteen swept blades, bright lip, red caliper). `color`: the rim colour (default per style, silver or dark). |
| `headlights` | `halogen` `led` | `led` for premium, else `halogen` | `led`: smoked lens with thin light lines (and a light line in the tail lights); `halogen`: a clear lens with a round reflector. |
| `tintedWindows` | boolean | false | Very dark glass, else a lighter reflective glass. |
| `roofBars` | boolean | false | Two rails and two cross bars. |
| `towbar` | boolean | false | Beam, arm, neck and ball behind the rear bumper. |
| `mirrorColor` | `{ hex }` or null | body colour | |
| `chromeTrim` | boolean | false | Bright strips along the sill of the side windows and across the tail, bright grille slats. |

## garage-door

`garage-door/sectional`. Wall context (wall with an opening), `frontZ` 20. The door is drawn as horizontal panels (about 520 mm each, at least 3) in the opening.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | required | 1000..7000 / 1500..4000. |
| `panelDesign` | `ribbed` `cassette` `smooth` `micro-ribbed` | `ribbed` | |
| `panelFinish` | `woodgrain` `smooth` `sandgrain` | `smooth` | Wood and textured materials use the procedural textures. |
| `exteriorColor`, `interiorColor` | colour | off-white | |
| `windows` | `{ count, row, shape }` | none | `count` 0..8 lights in panel `row` counted from the top; `shape`: `rectangular` `round` `arched`. |
| `wicket` | boolean | false | Pedestrian door in the leaf; drawn only when the door is closed and 1900 mm wide or more (`meta.wicket` tells). |
| `open` | 0..1 | 0 | Lifts the panels along the track under the ceiling. |

## swing-shutter

`swing-shutter/hinged` (sliding and folding shutters are drawn as hinged). Wall with a window; hinges on the outer edges; `sill` 900 by default.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | Width of the opening covered. |
| `leaves` | 1..4 | 2 | With 3 or 4 leaves the inner ones stay closed. |
| `panelStyle` | `boarded` `louvred-fixed` `louvred-adjustable` `solid` `mixed` | `boarded` | `mixed`: louvres above, boards below; `louvred-adjustable` adds the control rod. |
| `bar` | `none` `z` `straight` | `z` for `boarded`, else `none` | On the room side. |
| `topShape` | `straight` `arched` `sloping` | `straight` | |
| `color` | colour | off-white | |
| `open` | 0..1 | 0 | Swings the outer leaves up to 170 degrees. |

## venetian-blind

`venetian-blind/external` (raisable external slat blind). Wall with a window.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | |
| `slatProfile` | `flat` `c-shaped` `z-shaped` `s-shaped` | `c-shaped` | |
| `slatWidth` | mm | 80 | 40..130; the pitch is derived from it. |
| `slatColor`, `guideColor` | colour | off-white (`guideColor`: the slat colour) | |
| `headrail` | `{ cover, color }` | `fascia` | `cover`: `none` `fascia` `box`. |
| `tilt` | 0..90 | 45 | Degrees of the slats. |
| `open` | 0..1 | 0 | Fraction raised: the slats stack under the head rail. |

This family is distinct from `blind` (interior roller blind).

## awning

`awning/folding-arm` and `awning/cassette` (the sub-type gives the default `housing.kind`). Wall plus patio door and deck as context.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `projection` | mm | required | 1500..12000 / 500..5000. |
| `height` | mm | 2500 | Mounting height of the housing. |
| `housing` | `{ kind, color }` | `open` (`cassette` for the sub-type) | `kind`: `open` `semi-cassette` `cassette`. |
| `frameColor` | colour | off-white | Arms and brackets. |
| `fabricColor` | colour | sand | |
| `fabricPattern` | `plain` `striped` | `plain` | Stripes come from a generated texture. |
| `valance` | `{ kind, shape, height }` | `none` | `kind`: `none` `fixed` `roll-down`; `shape`: `straight` `wavy`; `height` 50..500. |
| `slope` | 0..60 degrees | 15 | |
| `open` | 0..1 | 1 | Extension of the arms; the front bar moves (`meta.frontBarZ`). |

## insect-screen

`insect-screen/fixed`, `insect-screen/pleated`, `insect-screen/roller`. A frame in the reveal of a window (wall context). The mesh is semi-transparent with a fine procedural weave.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | |
| `frameColor` | colour | off-white | |
| `meshKind` | `standard` `fine` `pollen` `pet` | `standard` | Changes the opacity and the weave; `pet` adds a stronger grille. |
| `meshColor` | colour | dark grey | |
| `hinge` | `left` `right` | none (`left` for `pleated`) | `fixed`: when given, `open` swings the frame outwards (up to 100 degrees). |
| `open` | 0..1 | 0 | `pleated`: the pleats gather towards the hinge side; `roller`: the mesh rolls up. |

## Procedural textures

`src/textures.js` generates every texture by code (no image file): `wood`, `parquet`, `tile`, `concrete`, `quartz`, `brushed`, `mirror`, `leather`, `fabric`, `stripes`, `asphalt`, `flake` (metallic paint), and the tyre treads. A material asks for one with the `tex` extra (`repeat`, `offset`, `tileMM`); they are deterministic and tile seamlessly. Scene descriptions gained two helpers, `torus` (rings: tyres, rims) and `tube` (a cylinder between two points).

## Profiles

`material` selects the cross-section of the members (frame, sash or leaf ring, mullion, glazing bead). Sections are defined in code in `src/profiles.js`; each member is an extrusion along a straight path with mitred ends (45 degrees for equal widths, `atan(other / own)` for unequal widths, e.g. a door leaf with a wider bottom rail).

| Window | frame width x depth | sash width | fixed light | edges |
|---|---|---|---|---|
| `pvc` | 62 x 70 mm | 58 mm | 34 mm | rounded (4 mm), stepped rebate, rounded bead |
| `alu` | 46 x 60 mm | 42 mm | 26 mm | crisp (1.2 mm bevel), thin shadow groove, square slim bead |
| `wood` | 68 x 78 mm | 62 mm | 42 mm | 3.5 mm chamfers, chamfered bead |

A weather drip (rejet d'eau) is clipped under the bottom rail of windows (not sliding) and doors, and a sloped sill (bavette) with a drip nose sits under windows.

## Components (nested products)

An OQF result has `components: [{ id, instances: [ <result with its own visual> ] }]`. The renderer draws the root, then every instance of every component, recursively. A component instance is placed relative to its parent from its own `visual.mount`:

| `mount` | Placement |
|---|---|
| `top` or `front` (default) | Covers the parent's opening. A roller shutter or screen is placed by its `mounting` (box in the reveal, on the façade...), a blind inside the window, a screen of a pergola under its front beam. |
| `left`, `right` | Beside the parent, edge to edge. |
| `back` | Behind the parent (300 mm). |

An optional `offset: [x, y, z]` (mm) is added to the placement. A roller-shutter component without `width` / `height` takes the dimensions of its parent window or door.

## Patches

`viewer.update(patch)` takes an RFC 6902 JSON Patch on the item. Component paths may use the component id: `/components/shutter/0/visual/open` is the same as `/components/0/instances/0/visual/open`.

## screen

Zip screen (`screen/zip`; `screen/cable` is drawn the same way): the same box, guides, curtain and bottom bar model as the roller shutter, with a fabric and much smaller boxes. In a wall (`facade`, `reveal`) it gets the same wall context as a shutter; under a beam it is a component of a pergola, or stand-alone with a placeholder beam and two posts.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | Opening (wall) or clear size under the beam. As a component of a pergola: the width between the posts of its face (the width or the depth of the pergola minus 240) and the height under the beam (pergola height minus 190); a larger size is shrunk to that. |
| `mounting` | `facade` `reveal` `beam` | `facade`, `beam` in a pergola | `beam`: the box is under a beam, the zip channels at both ends; as a pergola component it hangs at the middle of the beam of its face: `placement.side` (or `mount`: `front`, `back`, `left`, `right`) says which, see "Closures of a pergola". |
| `box` | as the roller shutter | `external`, `square`, derived size | Typical boxes are 85 to 150 mm (standard sizes 85, 100, 115, 130, 150, from the diameter of the rolled fabric on a 70 mm tube). `box.height`, `box.depth`, `box.size`, `box.shape`, `box.radius`, `box.chamfer`, `box.color` as for the roller shutter (`box.size` from 60 mm). `box.profile` (a full section) is reserved. |
| `fabricColor` | colour | grey | The fabric. |
| `openness` | 0..100 | 5 | Openness factor of the fabric in percent: a see-through look (the fabric is drawn translucent, never below 45 % opaque). |
| `guideColor`, `finalRailColor` | colour | RAL 7016 | Zip channels (about 38 wide) and weighted bottom bar. |
| `open` | 0..1 | 0 | As for the shutter. |
| `rollDirection`, `operation`, `operationSide` | | `exterior`, `motor`, `right` | As for the shutter, `operation` among `crank`, `motor`, `solar`. |

## blind

Interior roller blind (`blind/roller`): a very small cassette or a bare roll, a fabric, optional side guides, hung inside a window (the blind's z = 0 is the interior face of the window frame). As a component of a window it sits in the room-side reveal; alone, in a wall with a placeholder window. No operation fittings are drawn.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | parent's size | Window opening. |
| `mounting` | `reveal` `sash` | `reveal` | `reveal`: width of the opening; `sash`: hung on the sash, inside the frame (narrower, starting under the frame head). |
| `box` | `{ kind, shape, size, height, depth, radius, chamfer, color }` | `cassette`, `round`, derived (40 to 70) | `kind` `cassette` (a box of 40 to 70 mm) or `none` (a bare roll between two brackets). The other members as for the roller shutter (`box.size` from 30 mm). |
| `fabricColor`, `openness`, `finalRailColor` | | beige, 0, the fabric colour | `finalRailColor` is the colour of the thin bottom bar. |
| `guides` | boolean | `false` | Thin side guides (a tensioned blind). |
| `open` | 0..1 | 0 | As for the shutter. |

## gate

Driveway gates (`gate/swing`, `gate/sliding`). The members follow the provisional descriptor of the OQF `gate` profile (`spec/profiles/gate.md`); `style` and `top` are accepted as short aliases of `infill` and `topShape`, and `posts`, `motor`, `hinge` are additions of this renderer.

| Field | Type | Default | Notes |
|---|---|---|---|
| `width`, `height` | mm | required | Clear width between the pillars (800..8000) and height at the hinge side (800..3000). |
| `leaves` | `1` or `2` | 1 | `gate/swing` only; a sliding gate always has one leaf. |
| `split` | `equal` `unequal` | `equal` | Two leaves: 50 / 50 or 40 / 60 (left to right). |
| `hinge` | `left` `right` | `left` | Single swing leaf: the side of the hinges, as seen from the exterior. |
| `topShape` (alias `top`) | `straight` `arched` | `straight` | `arched`: the middle is higher than the hinge side by about 7 % of the width (350 mm at most). `inverted-arch` and `sloping` of the profile are not drawn yet (refused). |
| `infill` (alias `style`) | `bars` `slats` `solid` `mesh` `semi-open` | `bars` | `semi-open`: solid lower 40 %, bars above. `mesh`: fine wires. |
| `slatDirection` | `vertical` `horizontal` | `horizontal` | For `slats`. |
| `color` | colour | RAL 7016 | Frame, infill and posts. |
| `opening` | swing: `inward` `outward`; sliding: `left` `right` | `inward` / `left` | Swing: the way the leaves turn (inward = towards the property, -z). Sliding: the side the leaf slides to, as seen from the exterior. |
| `open` | 0..1 | 0 | State to draw: swing leaves turn up to 95 degrees, a sliding leaf travels its length minus 150 mm. |
| `posts` | boolean | `true` | Two square pillars (200 mm) with a cap, outside the clear width. |
| `motor` | boolean | `false` | Swing: an arm-operator housing per leaf; sliding: a drive unit. |

Component: a matching **pedestrian gate** is a `components` entry whose instance is a `gate/swing` with `mount: "left"` or `"right"`; the spacing counts the posts (the gate's `span` = width + two posts when `posts` is true, see `mountOffset`).
