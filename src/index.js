// Public API of @openquoteformat/render-3d.
export { createViewer } from './viewer.js';
export { buildScene, buildVisual, buildWindow, buildRollerShutter, buildPergola, buildDoor, buildGate, buildContext, normalizeVisual, toItem } from './builders/index.js';
export { applyPatch, diffVisual, PatchError } from './patch.js';
export { RAL, resolveColor, VisualError, FINISHES } from './colors.js';
export { registerFamily, getFamily, familyOf, FAMILIES } from './registry.js';
export { num, oneOf, glazingOf, flip, DEF_WHITE, DEF_STRUCT, NORMALIZED } from './normalize.js';
// Common members of `visual` (OQF 12.1.1), dimension lines, fidelity and the non-contractual mention.
export { normalizeCommon, withCommonGeometry, contextOptionsOf, anchorPoint, rotationFor, resolveFace, pickMedia, FIDELITIES, ANCHORS, SUPPORTS, FACES, LAYERS } from './common.js';
export { dimensionLine, dimensionLines, dimensionNames, parseDimensionName } from './dimensions.js';
export { noticeText, fallbackImageOf, presentationOf, NOTICE_TEXTS } from './notice.js';
