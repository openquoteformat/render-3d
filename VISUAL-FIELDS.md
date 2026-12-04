# Normalised `visual` fields

These are the fields `render-3d` reads from the `visual` object of an OQF configured item. They are a proposal for the future OQF product profiles: every product family below would get a profile that lists exactly these fields.

Unknown fields are ignored (so a supplier may add its own); invalid values throw a `VisualError` that names the field.

## Conventions

- **Units**: millimetres for every length, degrees for `bladeAngle`, fractions 0..1 for `open`.
- **Left / right** are always as seen from the **exterior**, facing the product (the viewer's left is `"left"`). A visual may set `"handedness": "interior"` to give left/right as seen from the interior instead; the renderer mirrors the leaf order and the hinge sides. (Window leaves are listed left to right in the same frame.)
- **Axes** of the scene description (internal, see `src/scene.js`): x to the right (exterior view), y up, z towards the exterior.
- **Colour**: `{ "ral": "7016" }` or `{ "hex": "#383e42" }`, plus an optional `finish`: `matt` | `satin` (default) | `gloss` | `textured` | `wood`. The shorthand strings `"ral:7016"` and `"#383e42"` are accepted. RAL values come from a small table of about 55 common RAL Classic colours (approximate sRGB, see `src/colors.js`); an unknown RAL gives a neutral grey and a console warning.
- **Fidelity**: the renderer draws a *generic* model from these fields. `supplier` and `model` are carried along but not used to change the geometry.

## Adding a family

A family is one file `src/families/<name>.js` (normaliser + `registerFamily`) plus a pure builder, tests, and a section in this file. The registry fields are described at the top of `src/registry.js`; the steps are in `AGENTS.md`, "Adding a product family". The first segment of `visual.type` is the registry name.

## Common

| Field | Type | Notes |
|---|---|---|
| `type` | string | Hierarchical path. The first segment selects the registered family: `window`, `roller-shutter`, `screen`, `blind`, `pergola`, `door`, `gate` (built in; a host may register more). The rest is a free sub-type (`window/casement`, `roller-shutter/renovation`, `pergola/bioclimatic`, `door/entrance`, `gate/swing`). Unknown first segment: error. |
| `supplier`, `model` | string | Optional, informational. |
| `sill` | number | Height of the product bottom above the ground (window, roller-shutter: default 900; door: 0). |
| `mount` | string | Only on a component, see below. |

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
| `bladeAngle` | 0..90 | 0 | 0 = closed, 90 = vertical. |
| `led` | `none` `perimeter` `blades` | `none` | `ledColor`: hex or colour, default warm white. |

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
| `width`, `height` | mm | parent's size | Opening (wall) or clear size under the beam. As a component of a pergola: the width between the posts (pergola width minus 240) and the height under the beam (pergola height minus 190). |
| `mounting` | `facade` `reveal` `beam` | `facade`, `beam` in a pergola | `beam`: the box is under a beam, the zip channels at both ends; as a pergola component it hangs at the middle of the front beam (`mount: front`) or the back beam (`back`). Side screens (`left`, `right`) are not drawn yet. |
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
