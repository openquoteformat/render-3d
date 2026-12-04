// renderThumbnail(itemOrVisual, { width, height, background, view }) -> Promise<PNG data URL>.
//
// One shared offscreen renderer (created on first use, resized per call, released by disposeThumbnails()):
// no shadow map, no controls, no animation loop: build the scene, render once, read the pixels, dispose the meshes.
// Framing comes from framing.js (same three-quarter direction for every family). The default background is transparent.

import * as THREE from 'three';
import { buildScene, needsContext } from './builders/index.js';
import { getFamily } from './registry.js';
import { elevationFor, frameCamera, viewOf } from './framing.js';
import { buildObject, disposeObject } from './three-map.js';
import { MaterialSet, decal, group } from './scene.js';

const K = 0.001;
let shared = null; // { renderer, scene, camera, canvas, env }
let queue = Promise.resolve(); // renders are serialised: they share one renderer

function ensure() {
  if (shared) return shared;
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  // Soft sky environment (a gradient, no hard-edged box) for glass and metal; the sun is a plain directional light.
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  for (const [o, col] of [[0, '#6f9bd0'], [0.42, '#dfe8f2'], [0.5, '#f6f6f3'], [0.56, '#a9a9a3'], [1, '#6f6e69']]) grad.addColorStop(o, col);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  const sky = new THREE.CanvasTexture(c);
  sky.mapping = THREE.EquirectangularReflectionMapping;
  sky.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(sky).texture;
  sky.dispose();
  pmrem.dispose();
  scene.environment = env;
  scene.environmentIntensity = 0.6;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b4aa, 0.45));
  const sun = new THREE.DirectionalLight(0xfffaf2, 1.8);
  sun.position.set(-3, 6, 5);
  scene.add(sun);
  shared = { renderer, scene, camera: new THREE.PerspectiveCamera(35, 1, 0.05, 500), canvas, env };
  return shared;
}

/** Releases the shared renderer (the next thumbnail creates a new one). */
export function disposeThumbnails() {
  if (!shared) return;
  shared.env.dispose();
  shared.renderer.dispose();
  shared.renderer.forceContextLoss?.();
  shared = null;
}

/** Soft ground shadow under a product that stands on the ground (bottom within 50 mm of it). */
function groundShadow(bounds) {
  const w = bounds.max[0] - bounds.min[0], d = Math.max(bounds.max[2] - bounds.min[2], 200);
  const mats = new MaterialSet();
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.32 });
  const cx = (bounds.min[0] + bounds.max[0]) / 2, cz = (bounds.min[2] + bounds.max[2]) / 2;
  return { materials: mats.map, root: group('shadow', [0, 0, 0], [decal('ground', [w + 600, d + 600], [w, d], [cx, 0.5, cz], 'contact', { axis: 'y' })]) };
}

function renderOnce(x, { width = 256, height = 256, background = null, view = 'three-quarter', timings } = {}) {
  const now = () => performance.now();
  const t0 = now();
  const built = buildScene(x, { context: needsContext(x) ? { wallMargin: 500, roof: false } : false }); // a shutter or screen needs its wall to read
  const walled = getFamily(built.family)?.camera?.walled ?? true;
  const v = viewOf(view);
  const f = frameCamera(built.bounds, { aspect: width / height, azimuth: v.azimuth, elevation: view === 'front' ? v.elevation : elevationFor(walled), fov: 35 });
  const { renderer, scene, camera } = ensure();
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.setClearColor(background ?? 0x000000, background ? 1 : 0);
  camera.aspect = width / height;
  camera.position.set(...f.position.map((p) => p * K));
  camera.lookAt(...f.target.map((p) => p * K));
  camera.updateProjectionMatrix();
  const t1 = now();
  const objs = [];
  for (const p of built.products) {
    const o = buildObject(p.description);
    o.position.set(p.offset[0] * K, p.offset[1] * K, p.offset[2] * K);
    scene.add(o);
    objs.push(o);
  }
  if (built.bounds.min[1] <= 50) { const s = buildObject(groundShadow(built.bounds)); scene.add(s); objs.push(s); }
  const t2 = now();
  renderer.render(scene, camera);
  const t3 = now();
  const url = shared.canvas.toDataURL('image/png'); // read in the same task as the render
  const t4 = now();
  for (const o of objs) { scene.remove(o); disposeObject(o); }
  if (timings) Object.assign(timings, { build: t1 - t0, meshes: t2 - t1, render: t3 - t2, encode: t4 - t3 }); // ms, for diagnostics
  return url;
}

/**
 * PNG data URL of a configured item (or a bare visual).
 * @param opts  { width: 256, height: 256, background: null (transparent) | CSS colour, view: 'three-quarter' | 'front' | 'interior',
 *                timings?: object filled with the ms spent in build / meshes / render / encode }
 */
export function renderThumbnail(x, opts = {}) {
  const job = queue.then(() => renderOnce(x, opts));
  queue = job.catch(() => {}); // one failing item does not block the next
  return job;
}
