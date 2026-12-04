// createViewer(container, options): a three.js viewer for OQF visuals.
//
//   show(resultOrVisual)  draw an OQF configured item (or a bare visual)
//   update(patch)         apply an RFC 6902 JSON Patch to the current item; rebuilds only what changed
//   setView('exterior'|'interior'), setContext(boolean | { wallColor, walls }), setDimensions(boolean)
//   snapshot() -> PNG data URL of the current frame; exportGLTF() -> Promise<ArrayBuffer> (.glb)
//   fit(), renderNow(), getItem(), dispose()

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildScene, toItem } from './builders/index.js';
import { boundsOf } from './scene.js';
import { frameCamera } from './framing.js';
import { applyPatch } from './patch.js';
import { getFamily } from './registry.js';
import { applyMaterials, buildObject, disposeObject } from './three-map.js';

const K = 0.001;

export function createViewer(container, options = {}) {
  const opts = { background: '#e6e9ec', context: true, shadows: true, ...options };

  // --- renderer, scene, lights ---------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: !!opts.preserveDrawingBuffer });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = opts.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; // filmic roll-off: highlights on glass and metal stay smooth
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // Neutral studio gradient: lighter at the horizon, slightly darker at the top. `options.background` sets the base tone.
  const bg = new THREE.Color(opts.background);
  const gradientTexture = (() => {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const g = c.getContext('2d');
    const top = bg.clone().multiplyScalar(0.93), mid = bg.clone().multiplyScalar(1.03);
    const css = (col) => `#${col.getHexString()}`; // getHexString() encodes the linear working colour to sRGB
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, css(top));
    grad.addColorStop(0.55, css(mid));
    grad.addColorStop(1, css(mid));
    g.fillStyle = grad;
    g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  scene.background = gradientTexture;
  scene.fog = new THREE.Fog(bg.clone().multiplyScalar(1.03), 25, 70); // the ground fades into the background
  const pmrem = new THREE.PMREMGenerator(renderer);
  // Soft sky environment (equirectangular gradient with a bright sun blob): smooth reflections on glass and metal,
  // instead of the hard-edged box of a studio environment.
  const envSky = (() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#6f9bd0');
    grad.addColorStop(0.42, '#dfe8f2');
    grad.addColorStop(0.5, '#f6f6f3'); // horizon
    grad.addColorStop(0.56, '#a9a9a3');
    grad.addColorStop(1, '#6f6e69'); // ground
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 256);
    const sunGrad = g.createRadialGradient(150, 70, 2, 150, 70, 60);
    sunGrad.addColorStop(0, 'rgba(255,252,240,1)');
    sunGrad.addColorStop(1, 'rgba(255,252,240,0)');
    g.fillStyle = sunGrad;
    g.fillRect(0, 0, 512, 256);
    const t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const envTex = pmrem.fromEquirectangular(envSky).texture;
  envSky.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b4aa, 0.35));
  const sun = new THREE.DirectionalLight(0xfffaf2, 1.7);
  sun.castShadow = opts.shadows;
  sun.shadow.mapSize.set(4096, 4096);
  // Thin members (slats 4 mm, glass 4 mm) need a normal-offset bias rather than a depth bias: it removes the dotted
  // self-shadow acne on the shutter curtain without detaching the contact shadows.
  sun.shadow.bias = -0.00015;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(60, 64),
    new THREE.MeshStandardMaterial({ color: '#d5d8db', roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.002;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 200);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.maxPolarAngle = Math.PI * 0.495; // never go under the ground (frame() narrows it for joinery)
  controls.enableDamping = false;

  // --- state -------------------------------------------------------------------------
  let item = null;
  let view = opts.view ?? 'exterior';
  let lastFit = null; // { center, size } of the last framing
  const objs = new Map(); // product key -> { group, geoKey, matKey }
  let raf = 0;
  let disposed = false;

  const requestRender = () => {
    if (raf || disposed) return;
    raf = requestAnimationFrame(() => { raf = 0; renderNow(); });
  };
  function renderNow() {
    if (disposed) return;
    renderer.render(scene, camera);
    renderer.domElement.dataset.rendered = String(Number(renderer.domElement.dataset.rendered || 0) + 1);
  }
  controls.addEventListener('change', requestRender);

  function resize() {
    const w = container.clientWidth || 800, h = container.clientHeight || 600;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    requestRender();
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(container);
  resize();

  // --- dimension lines (overlay) -------------------------------------------------------------
  // Three lines with mm labels around the root product: width (below), height (right side), depth (pergolas).
  let showDims = !!opts.dimensions;
  const dimGroup = new THREE.Group();
  scene.add(dimGroup);
  function label(text) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(255,255,255,0.92)'; g.strokeStyle = '#2a3036'; g.lineWidth = 3;
    g.beginPath(); g.roundRect(4, 8, 248, 48, 14); g.fill(); g.stroke();
    g.fillStyle = '#1b2025'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 128, 33);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
    sp.renderOrder = 10;
    return sp;
  }
  function clearDims() {
    for (const o of [...dimGroup.children]) {
      dimGroup.remove(o);
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    }
  }
  /** One dimension line from a to b (metres) with end ticks and a label of `mm` millimetres at the middle. */
  function addDim(a, b, tick, mm) {
    const pts = [a, b, a.clone().sub(tick), a.clone().add(tick), b.clone().sub(tick), b.clone().add(tick)];
    const geo = new THREE.BufferGeometry().setFromPoints([pts[0], pts[1], pts[2], pts[3], pts[4], pts[5]]);
    const line = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x2a3036, depthTest: false }));
    line.renderOrder = 9;
    dimGroup.add(line);
    const sp = label(`${Math.round(mm)} mm`);
    sp.position.copy(a.clone().add(b).multiplyScalar(0.5));
    const h = Math.max(0.24, a.distanceTo(b) * 0.08);
    sp.scale.set(h * 4, h, 1);
    dimGroup.add(sp);
  }
  function refreshDims() {
    clearDims();
    if (!showDims || !current) return;
    const root = current.products.find((p) => p.key === 'root');
    if (!root) return;
    const bb = boundsOfDesc(root);
    const [x0, y0, z0] = bb.min.map((v) => v * K), [x1, y1, z1] = bb.max.map((v) => v * K);
    const off = 0.18;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    addDim(V(x0, y0, z1 + off), V(x1, y0, z1 + off), V(0, 0.05, 0), (x1 - x0) / K); // width, in front of the base
    addDim(V(x1 + off, y0, z1 + off), V(x1 + off, y1, z1 + off), V(0.05, 0, 0), (y1 - y0) / K); // height, right side
    if (current.family === 'pergola') addDim(V(x1 + 0.7, y0, z0), V(x1 + 0.7, y0, z1), V(0.05, 0, 0), (z1 - z0) / K); // depth, further out so labels do not overlap
    requestRender();
  }

  // --- scene sync ------------------------------------------------------------------------

  /** Brings the three.js objects in line with a freshly built scene description. */
  function sync(built) {
    const seen = new Set();
    for (const p of built.products) {
      seen.add(p.key);
      const geoKey = JSON.stringify([p.description.root, p.offset]);
      const matKey = JSON.stringify(p.description.materials);
      const cur = objs.get(p.key);
      if (cur && cur.geoKey === geoKey) {
        // Geometry identical: only refresh materials if they changed (colour/finish edits).
        if (cur.matKey !== matKey) {
          applyMaterials(cur.group, p.description.materials);
          cur.matKey = matKey;
        }
        continue;
      }
      if (cur) { scene.remove(cur.group); disposeObject(cur.group); }
      const group = buildObject(p.description);
      group.position.set(p.offset[0] * K, p.offset[1] * K, p.offset[2] * K);
      scene.add(group);
      objs.set(p.key, { group, geoKey, matKey });
    }
    for (const [key, o] of objs) {
      if (!seen.has(key)) { scene.remove(o.group); disposeObject(o.group); objs.delete(key); }
    }
  }

  /** Bounds of a product in scene millimetres (offset included). */
  function boundsOfDesc(p) {
    const b = boundsOf(p.description);
    return { min: b.min.map((v, i) => v + p.offset[i]), max: b.max.map((v, i) => v + p.offset[i]) };
  }

  /** Product bounds in metres (context excluded). */
  function productBounds(built) {
    const b = built.bounds;
    return {
      center: new THREE.Vector3(((b.min[0] + b.max[0]) / 2) * K, ((b.min[1] + b.max[1]) / 2) * K, ((b.min[2] + b.max[2]) / 2) * K),
      size: new THREE.Vector3((b.max[0] - b.min[0]) * K, (b.max[1] - b.min[1]) * K, (b.max[2] - b.min[2]) * K),
    };
  }

  let current = null; // last built scene
  function frame(built) {
    const { center, size } = productBounds(built);
    lastFit = { center: center.clone(), size: size.clone() };
    const walled = getFamily(built.family)?.camera?.walled ?? true;
    const side = view === 'interior' ? -1 : 1;
    const fam = getFamily(built.family);
    // A product with a house wall behind it (pergola) has no "inside": its second view stays on the open side, from the other diagonal.
    const az = fam?.camera?.interiorFront && side < 0 ? -0.9 : (side > 0 ? 0 : Math.PI) + side * 0.4; // slight three-quarter view
    const el = walled ? 0.1 : 0.5;
    // Frame the PRODUCT (its eight bounding-box corners, margin 35 % for joinery set in a wall, 20 % for free-standing products):
    // the house context around it stays in the picture as surroundings, it does not decide the distance.
    const b = built.bounds;
    const fc = frameCamera(b, { fov: camera.fov, aspect: camera.aspect, azimuth: az, elevation: el, margin: walled ? 1.35 : 1.2 });
    const dist = fc.distance * K;
    camera.position.set(fc.position[0] * K, fc.position[1] * K, fc.position[2] * K);
    controls.target.copy(center);
    // Joinery (walled families): horizontal orbit only, no pan, like walking round the product.
    // Free-standing products (pergola) keep the free orbit. `options.orbit`: 'auto' | 'free' | 'horizontal'.
    const horizontal = opts.orbit === 'horizontal' || (opts.orbit !== 'free' && walled);
    controls.minPolarAngle = horizontal ? Math.PI * 0.42 : 0;
    controls.maxPolarAngle = horizontal ? Math.PI * 0.55 : Math.PI * 0.495;
    controls.enablePan = !horizontal;
    controls.minDistance = dist * 0.15;
    controls.maxDistance = dist * 4;
    controls.update();
    // Key light on the viewer's side, shadow box sized to the product.
    const r = Math.max(size.x, size.y, size.z) * 1.4 + 1;
    sun.position.set(center.x + side * -r * 0.6, center.y + r * 1.1, center.z + side * r * 1.0);
    sun.target.position.copy(center);
    const sc = sun.shadow.camera;
    sc.left = sc.bottom = -r * 1.3; sc.right = sc.top = r * 1.3;
    sc.near = 0.1; sc.far = r * 6;
    sc.updateProjectionMatrix();
    requestRender();
  }

  function rebuild(newItem, { refit }) {
    const built = buildScene(newItem, { context: opts.context }); // throws VisualError before anything changes
    item = newItem;
    current = built;
    sync(built);
    const pb = productBounds(built);
    const grew = lastFit && (pb.size.length() > lastFit.size.length() * 1.6 || pb.size.length() < lastFit.size.length() / 1.6);
    if (refit || !lastFit || grew) frame(built);
    else requestRender();
    refreshDims();
  }

  // --- public API -------------------------------------------------------------------------
  return {
    /** Draws an OQF configured item ({visual, components}) or a bare visual object. */
    show(x) { rebuild(structuredClone(toItem(x)), { refit: true }); },
    /** Applies a JSON Patch to the current item and updates the scene. */
    update(patch) {
      if (!item) throw new Error('update() called before show()');
      rebuild(applyPatch(item, patch), { refit: false });
    },
    /** glTF export of the products (the house context and ground excluded): resolves with a binary .glb ArrayBuffer. */
    async exportGLTF() {
      const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
      const groups = [...objs].filter(([k]) => k !== 'context').map(([, o]) => o.group);
      return new GLTFExporter().parseAsync(groups, { binary: true });
    },
    /** Shows or hides dimension lines (mm labels) around the root product. */
    setDimensions(on) { showDims = !!on; refreshDims(); },
    /** PNG data URL of the current frame (rendered synchronously, so no preserveDrawingBuffer is needed). */
    snapshot() { renderNow(); return renderer.domElement.toDataURL('image/png'); },
    /** Shows or hides the house context (wall, roof edge, terrace), or tunes it: { wallColor, walls } (see buildContext). */
    setContext(on) {
      opts.context = on && typeof on === 'object' ? on : !!on;
      if (item) rebuild(item, { refit: false });
    },
    setView(v) {
      if (v !== 'exterior' && v !== 'interior') throw new Error(`Unknown view "${v}" (exterior | interior)`);
      view = v;
      if (current) frame(current);
    },
    fit() { if (current) frame(current); },
    /** Places the camera around the product: azimuth/elevation in radians (azimuth 0 = in front, exterior side), distance factor relative to the framing distance, `offset` (mm) moves the look-at point away from the product centre. */
    setCamera({ azimuth = 0, elevation = 0.15, zoom = 1, offset = [0, 0, 0] } = {}) {
      if (!current) return;
      const { center, size } = productBounds(current);
      center.add(new THREE.Vector3(offset[0] * K, offset[1] * K, offset[2] * K)); // look at a point of the product (mm from its centre)
      const dist = (Math.max(size.x, size.y, size.z * 0.8) / 2 / Math.tan((camera.fov * Math.PI) / 360)) * ((getFamily(current.family)?.camera?.walled ?? true) ? 2.1 : 1.6) * zoom;
      camera.position.set(
        center.x + Math.sin(azimuth) * Math.cos(elevation) * dist,
        center.y + Math.sin(elevation) * dist,
        center.z + Math.cos(azimuth) * Math.cos(elevation) * dist,
      );
      controls.target.copy(center);
      controls.update();
      requestRender();
    },
    getItem() { return item ? structuredClone(item) : null; },
    renderNow,
    get canvas() { return renderer.domElement; },
    /** The three.js scene (for hosts that add overlays, and for debugging). */
    get scene() { return scene; },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      controls.dispose();
      for (const o of objs.values()) disposeObject(o.group);
      objs.clear();
      envTex.dispose();
      gradientTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
