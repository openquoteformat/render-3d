// createViewer(container, options): a three.js viewer for OQF visuals.
//
//   show(resultOrVisual)  draw an OQF configured item (or a bare visual)
//   update(patch)         apply an RFC 6902 JSON Patch to the current item; rebuilds only what changed
//   setView('exterior'|'interior'), setContext(boolean | { wallColor, walls }), setDimensions(boolean)
//   snapshot() -> PNG data URL of the current frame; exportGLTF() -> Promise<ArrayBuffer> (.glb)
//   fit(), renderNow(), getItem(), dispose()
//   exportUSDZ({ anchor }) -> Promise<Uint8Array> (.usdz for AR Quick Look); exportGLTF() -> .glb
//   flyTo(pose, ms), viewPose(name) / goToView(name, ms)   smooth camera moves and named views (front, side, top, eye, three-quarter)
//   setAutoRotate(on, speed), setLighting('day' | 'dusk', ms)   slow turntable, evening light
//   showDimension(name) / hideDimension() / dimensionNames()   one named dimension line (e.g. while a field has the focus), see dimensions.js
//   fidelity, notice, fallbackShown   what the drawing is worth: the `visual.fidelity` and the non-contractual mention (see notice.js)
//
// Options: `background` (sky tone of the gradient), `groundColor` (ground disc), ... `notice` (text of the mention: a string or { en, fr, ... }; false = the host draws its own), `locale` ('en'),
// `resolveMedia(path) -> url` or `mediaBase` (where `media` paths of the item point to; default: the path as it is).

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildScene, toItem } from './builders/index.js';
import { boundsOf } from './scene.js';
import { frameCamera } from './framing.js';
import { viewPose } from './views.js';
import { arAnchorOf } from './ar.js';
import { applyPatch } from './patch.js';
import { dimensionLine, dimensionLines, dimensionNames } from './dimensions.js';
import { fallbackImageOf, presentationOf } from './notice.js';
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
  // The canvas is repainted when the lighting changes (day / dusk), see setLighting().
  const bg = new THREE.Color(opts.background);
  const gradCanvas = document.createElement('canvas');
  gradCanvas.width = 4;
  gradCanvas.height = 256;
  const css = (col) => `#${col.getHexString()}`; // getHexString() encodes the linear working colour to sRGB
  function paintGradient(base) {
    const g = gradCanvas.getContext('2d');
    const top = base.clone().multiplyScalar(0.93), mid = base.clone().multiplyScalar(1.03);
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, css(top));
    grad.addColorStop(0.55, css(mid));
    grad.addColorStop(1, css(mid));
    g.fillStyle = grad;
    g.fillRect(0, 0, 4, 256);
  }
  paintGradient(bg);
  const gradientTexture = new THREE.CanvasTexture(gradCanvas);
  gradientTexture.colorSpace = THREE.SRGBColorSpace;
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

  const hemi = new THREE.HemisphereLight(0xffffff, 0xb8b4aa, 0.35);
  scene.add(hemi);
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
    new THREE.MeshStandardMaterial({ color: opts.groundColor ?? '#d5d8db', roughness: 1 }), // `groundColor`: the ground disc round the product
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
  const focusGroup = new THREE.Group(); // the line of the dimension a host asked for (showDimension)
  scene.add(focusGroup);
  function clearGroup(g) {
    for (const o of [...g.children]) {
      g.remove(o);
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    }
  }
  const clearDims = () => clearGroup(dimGroup);
  /** One dimension line from a to b (metres) with end ticks and a label of `mm` millimetres at the middle. */
  function addDim(a, b, tick, mm, target = dimGroup, text = `${Math.round(mm)} mm`) {
    const pts = [a, b, a.clone().sub(tick), a.clone().add(tick), b.clone().sub(tick), b.clone().add(tick)];
    const geo = new THREE.BufferGeometry().setFromPoints([pts[0], pts[1], pts[2], pts[3], pts[4], pts[5]]);
    const line = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x2a3036, depthTest: false }));
    line.renderOrder = 9;
    target.add(line);
    const sp = label(text);
    sp.position.copy(a.clone().add(b).multiplyScalar(0.5));
    const h = Math.max(0.24, a.distanceTo(b) * 0.08);
    sp.scale.set(h * 4, h, 1);
    target.add(sp);
  }
  // A named dimension (opening.width, ordered.height, overall.depth...) shown on demand, typically while a field has the focus.
  let focusName = null;
  function refreshFocus() {
    clearGroup(focusGroup);
    if (!focusName || !current) return [];
    const rootP = current.products.find((p) => p.key === 'root');
    const lines = dimensionLines(focusName, current.common, boundsOfDesc(rootP), current.bounds, current.products.find((p) => p.key === 'context')?.description.meta?.opening);
    for (const l of lines) {
      const [a, b, t] = [l.from, l.to, l.tick].map((v) => new THREE.Vector3(v[0] * K, v[1] * K, v[2] * K));
      addDim(a, b, t, l.mm, focusGroup, l.label);
    }
    requestRender();
    return lines;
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

  // --- fidelity, fallback image and non-contractual mention --------------------------------------
  const mediaUrl = (path) => (opts.resolveMedia ? opts.resolveMedia(path) : opts.mediaBase ? `${String(opts.mediaBase).replace(/\/?$/, '/')}${path}` : path);
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative'; // the overlays are placed inside
  const overlay = document.createElement('div'); // the fallback image, over the canvas
  overlay.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#e6e9ec';
  const overlayImg = document.createElement('img');
  overlayImg.style.cssText = 'max-width:100%;max-height:100%;object-fit:contain';
  overlayImg.alt = '';
  overlay.appendChild(overlayImg);
  const badge = document.createElement('div'); // the mention
  badge.dataset.oqfNotice = '';
  badge.style.cssText = 'position:absolute;left:8px;bottom:8px;display:none;padding:2px 8px;border-radius:4px;background:rgba(255,255,255,.88);color:#2a3036;font:12px sans-serif;pointer-events:none';
  container.append(overlay, badge);
  let fallbackShown = false; // the whole drawing is replaced by an image
  function updateNotice() {
    const p = presentationOf(current?.common?.fidelity ?? declared, { fallback: fallbackShown || [...objs.values()].some((o) => o.group.userData.mediaImage), // an accessory drawn as an image (its model is missing) is not contractual
      text: opts.notice === false ? undefined : opts.notice, locale: opts.locale });
    state.presentation = p;
    badge.textContent = p.text ?? '';
    badge.style.display = p.nonContractual && opts.notice !== false ? 'block' : 'none';
    renderer.domElement.dataset.fidelity = p.fidelity ?? '';
    renderer.domElement.dataset.nonContractual = String(p.nonContractual);
  }
  let declared = null; // fidelity of the item when it could not be drawn (the fallback image is shown)
  const state = { presentation: presentationOf(null) };
  /** Shows `path` instead of the 3D drawing (an item of a family nobody here draws, or a drawing that failed). */
  function showFallback(path, newItem) {
    fallbackShown = true;
    declared = ['realistic', 'similar', 'example'].includes(newItem?.visual?.fidelity) ? newItem.visual.fidelity : null;
    overlayImg.src = mediaUrl(path);
    overlay.style.display = 'flex';
    current = null;
    clearGroup(focusGroup);
    updateNotice();
  }
  function hideFallback() {
    if (!fallbackShown) return;
    fallbackShown = false;
    declared = null;
    overlay.style.display = 'none';
  }
  // The model (glTF) or the image of an accessory, from its `media`: the model when it loads, else the image, else the
  // procedural drawing stays. Fitted in the box of the accessory, its back on the product face (the group origin).
  async function attachMedia(grp, meta) {
    const { model, fallback } = meta.media ?? {};
    const [w, h, d] = (meta.size ?? [80, 80, 80]).map((v) => v * K);
    const hideProcedural = () => grp.children.forEach((c) => { c.visible = false; });
    if (model) {
      try {
        const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
        const gltf = await new GLTFLoader().loadAsync(mediaUrl(model));
        const obj = gltf.scene;
        const b = new THREE.Box3().setFromObject(obj), sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
        const k = Math.min(w / (sz.x || 1), h / (sz.y || 1), d / (sz.z || 1));
        obj.scale.setScalar(k);
        obj.position.set(-c.x * k, -c.y * k, -b.min.z * k); // centred on the anchor, back on the face
        hideProcedural();
        grp.add(obj);
        requestRender();
        return;
      } catch { /* no model: the image, if any */ }
    }
    if (fallback) {
      try {
        const tex = await new THREE.TextureLoader().loadAsync(mediaUrl(fallback));
        tex.colorSpace = THREE.SRGBColorSpace;
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
        plane.position.z = d * 0.5;
        hideProcedural();
        grp.add(plane);
        grp.userData.mediaImage = true; // an image stands for a drawing: not contractual
        updateNotice();
        requestRender();
      } catch { /* the procedural drawing stays */ }
    }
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
      if (p.description.meta?.media) attachMedia(group, p.description.meta);
    }
    for (const [key, o] of objs) {
      if (!seen.has(key)) { scene.remove(o.group); disposeObject(o.group); objs.delete(key); }
    }
    collectLeds(); // new or recoloured LEDs start in the state of the current lighting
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
    let built;
    try {
      built = buildScene(newItem, { context: opts.context }); // throws VisualError before anything changes
    } catch (e) {
      // A family nobody here draws, or a drawing that fails: the image of the item stands for it, marked non-contractual.
      const path = fallbackImageOf(newItem);
      if (!path) throw e;
      console.warn(`render-3d: showing the fallback image (${e.message})`);
      item = newItem;
      showFallback(path, newItem);
      return;
    }
    hideFallback();
    item = newItem;
    current = built;
    sync(built);
    const pb = productBounds(built);
    const grew = lastFit && (pb.size.length() > lastFit.size.length() * 1.6 || pb.size.length() < lastFit.size.length() / 1.6);
    if (refit || !lastFit || grew) frame(built);
    else requestRender();
    refreshDims();
    refreshFocus();
    updateNotice();
  }

  // --- smooth camera, turntable, evening light -----------------------------------------------
  // One animation loop serves the three: it runs only while something moves (a camera flight, the turntable, a lighting change).
  let fly = null; // { t0, ms, from: {p, t}, to: {p, t} } in metres
  let lightFx = null; // { t0, ms, from, to } progress of the day -> dusk blend
  let lightK = 0; // 0 = day, 1 = dusk
  let lightingName = 'day';
  let loop = 0;
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2);
  const needLoop = () => !!fly || !!lightFx || controls.autoRotate || (ledCycle && lightK > 0.02);
  function tick(now) {
    loop = 0;
    if (disposed) return;
    if (fly) {
      const k = Math.min(1, (now - fly.t0) / fly.ms), e = ease(k);
      camera.position.lerpVectors(fly.from.p, fly.to.p, e);
      controls.target.lerpVectors(fly.from.t, fly.to.t, e);
      if (k >= 1) fly = null;
    }
    if (lightFx) {
      const k = Math.min(1, (now - lightFx.t0) / lightFx.ms);
      applyLighting(lightFx.from + (lightFx.to - lightFx.from) * ease(k));
      if (k >= 1) lightFx = null;
    }
    if (ledCycle && lightK > 0.02) applyLeds(now); // the colour of the cycling LEDs moves with the time
    controls.update(); // also advances the turntable; fires 'change' -> a render
    requestRender();
    if (needLoop()) loop = requestAnimationFrame(tick);
  }
  const wake = () => { if (!loop && !disposed && needLoop()) loop = requestAnimationFrame(tick); };
  // Touching the camera ends a flight and the turntable (the visitor takes the lead).
  controls.addEventListener('start', () => {
    fly = null;
    if (controls.autoRotate) { controls.autoRotate = false; opts.onInteraction?.('autorotate'); }
  });

  // Day and dusk: the two states are numbers and colours blended by k (0..1). Colours of the day are those set at creation.
  const L = {
    bg: [bg.clone(), new THREE.Color('#41507a')],
    sun: [sun.color.clone(), new THREE.Color('#ffd2a6')],
    sunI: [sun.intensity, 0.8],
    hemiSky: [hemi.color.clone(), new THREE.Color('#9aa8dc')],
    hemiI: [hemi.intensity, 0.7],
    envI: [scene.environmentIntensity, 0.3],
    exposure: [renderer.toneMappingExposure, 1.1],
    ground: [ground.material.color.clone(), new THREE.Color('#58627a')],
  };
  const mix = (pair, k) => (typeof pair[0] === 'number' ? pair[0] + (pair[1] - pair[0]) * k : pair[0].clone().lerp(pair[1], k));
  // --- LEDs: the lit elements of the product (emissive strips, their halos, their lights) follow the evening lighting ------------------
  // The builders tag them (`led` on a material, a light or a glow; `cycle` for a colour that moves slowly through the hues).
  // By day they are dim and dark; at dusk they glow (k = 1) with the colour of the visual, or the colour cycle.
  let leds = []; // { o: material | light | glow }
  let ledCycle = false; // some LED asks for the colour cycle
  const ledColor = new THREE.Color();
  function collectLeds() {
    const list = [], mats = new Set();
    scene.traverse((o) => {
      if (o.userData?.led) list.push(o);
      else if (o.isMesh) for (const m of [].concat(o.material)) if (m?.userData?.led && !mats.has(m)) { mats.add(m); list.push(m); }
    });
    leds = list;
    ledCycle = list.some((o) => o.userData.cycle);
    applyLeds(performance.now());
    wake();
  }
  function applyLeds(now) {
    const k = lightK;
    for (const o of leds) {
      const ud = o.userData;
      const col = ud.cycle ? ledColor.setHSL((now / 24000) % 1, 0.7, 0.6, THREE.SRGBColorSpace) : ud.baseColor; // one soft turn of the hues in 24 s
      if (o.isLight) { o.color.copy(col); o.intensity = ud.baseIntensity * k; }
      else if (ud.glow) { o.material.color.copy(col); o.material.opacity = ud.baseOpacity * k; o.visible = k > 0.01; }
      else { o.emissive.copy(col); o.color.copy(col); o.emissiveIntensity = 0.2 + 3 * k; }
    }
  }

  function applyLighting(k) {
    lightK = k;
    const base = mix(L.bg, k);
    paintGradient(base);
    gradientTexture.needsUpdate = true;
    scene.fog.color.copy(base).multiplyScalar(1.03);
    sun.color.copy(mix(L.sun, k));
    sun.intensity = mix(L.sunI, k);
    hemi.color.copy(mix(L.hemiSky, k));
    hemi.intensity = mix(L.hemiI, k);
    scene.environmentIntensity = mix(L.envI, k);
    renderer.toneMappingExposure = mix(L.exposure, k);
    ground.material.color.copy(mix(L.ground, k));
    applyLeds(performance.now());
  }

  /** Frame used by named views: bounds of the product (mm) and the lens. */
  function poseOf(name) {
    if (!current) return null;
    const pose = viewPose(name, current.bounds, { fov: camera.fov, aspect: camera.aspect });
    return { position: pose.position.map((v) => v * K), target: pose.target.map((v) => v * K) };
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
    /**
     * Moves the camera smoothly to `{ position:[x,y,z], target:[x,y,z] }` (metres) in `ms` milliseconds (0 = at once).
     */
    flyTo({ position, target }, ms = 900) {
      const to = { p: new THREE.Vector3(...position), t: new THREE.Vector3(...target) };
      if (!ms) { camera.position.copy(to.p); controls.target.copy(to.t); controls.update(); requestRender(); return; }
      fly = { t0: performance.now(), ms, from: { p: camera.position.clone(), t: controls.target.clone() }, to };
      wake();
    },
    /** The pose (metres) of a named view of the current product: `front`, `side`, `top`, `eye`, `three-quarter`. Null before show(). */
    viewPose(name) { return poseOf(name); },
    /** Flies to a named view (see viewPose). The orbit limits are lifted while a view such as `top` is shown. */
    goToView(name, ms = 900) {
      const pose = poseOf(name);
      if (!pose) return;
      controls.minPolarAngle = 0;
      controls.maxPolarAngle = Math.PI * 0.495;
      this.flyTo(pose, ms);
    },
    /** Flies to an orbit position round the product (radians; azimuth 0 = in front, on the exterior side). `margin` > 1 leaves air around it. */
    goToAngle({ azimuth = 0.6, elevation = 0.25, margin = 1.2 } = {}, ms = 900) {
      if (!current) return;
      const f = frameCamera(current.bounds, { fov: camera.fov, aspect: camera.aspect, azimuth, elevation, margin });
      controls.minPolarAngle = 0;
      controls.maxPolarAngle = Math.PI * 0.495;
      this.flyTo({ position: f.position.map((v) => v * K), target: f.target.map((v) => v * K) }, ms);
    },
    /** Slow turntable around the product (`speed` 1 = one turn in 30 s at 60 fps); the visitor stops it by touching the view. */
    setAutoRotate(on, speed = 0.8) {
      controls.autoRotate = !!on;
      controls.autoRotateSpeed = speed;
      wake();
    },
    get autoRotate() { return controls.autoRotate; },
    /** 'day' (default) or 'dusk' (evening: the LEDs of the product glow); blended over `ms`. */
    setLighting(name, ms = 900) {
      if (name !== 'day' && name !== 'dusk') throw new Error(`Unknown lighting "${name}" (day | dusk)`);
      lightingName = name;
      lightFx = { t0: performance.now(), ms: Math.max(1, ms), from: lightK, to: name === 'dusk' ? 1 : 0 };
      wake();
    },
    get lighting() { return lightingName; },
    /**
     * .usdz of the products (house context and ground excluded) for AR Quick Look on iPhone / iPad. `anchor`: 'floor' or 'wall'
     * (default: from the family of the item: a pergola on the floor, a screen or a shutter on a wall). Resolves with a Uint8Array.
     */
    async exportUSDZ({ anchor } = {}) {
      const { USDZExporter } = await import('three/addons/exporters/USDZExporter.js');
      const root = new THREE.Group();
      for (const [key, o] of objs) if (key !== 'context') root.add(arSafeClone(o.group));
      const where = anchor ?? arAnchorOf(current?.family);
      const bytes = await new USDZExporter().parseAsync(root, {
        quickLookCompatible: true,
        ar: { anchoring: { type: 'plane' }, planeAnchoring: { alignment: where === 'wall' ? 'vertical' : 'horizontal' } },
      });
      return bytes;
    },
    /** The anchor AR will use for the current item: 'floor' | 'wall'. */
    get arAnchor() { return arAnchorOf(current?.family); },
    /** glTF export of the products (the house context and ground excluded): resolves with a binary .glb ArrayBuffer. */
    async exportGLTF() {
      const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
      const groups = [...objs].filter(([k]) => k !== 'context').map(([, o]) => o.group);
      const halos = leds.filter((o) => o.userData.glow && o.visible); // the halos are an effect of the view, not part of the product
      halos.forEach((o) => { o.visible = false; });
      try { return await new GLTFExporter().parseAsync(groups, { binary: true }); } finally { halos.forEach((o) => { o.visible = true; }); }
    },
    /**
     * Shows the line of one named dimension: "opening.width", "ordered.height", "overall.depth", "width"..., or a layer ("ordered":
     * its width and height). Kept up to date while the item changes. Returns the lines drawn (empty when the item gives no such dimension).
     * A host calls it when a field takes the focus and `hideDimension()` when it loses it.
     */
    showDimension(name) { focusName = name; return refreshFocus(); },
    hideDimension() { focusName = null; refreshFocus(); },
    /** The names of the dimensions the current item can show. */
    dimensionNames() {
      if (!current) return [];
      const b = boundsOfDesc(current.products.find((p) => p.key === 'root'));
      return dimensionNames(current.common, { width: b.max[0] - b.min[0], height: b.max[1] - b.min[1], depth: b.max[2] - b.min[2] });
    },
    /** `visual.fidelity` of the item (`realistic` | `similar` | `example`), or null when it declares nothing. */
    get fidelity() { return state.presentation.fidelity; },
    /** `{ fidelity, nonContractual, reason, text }`: whether the picture carries the non-contractual mention (and why). */
    get notice() { return state.presentation; },
    /** True while an image replaces the 3D drawing. */
    get fallbackShown() { return fallbackShown; },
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
      cancelAnimationFrame(loop);
      ro?.disconnect();
      controls.dispose();
      for (const o of objs.values()) disposeObject(o.group);
      objs.clear();
      clearGroup(focusGroup);
      overlay.remove();
      badge.remove();
      envTex.dispose();
      gradientTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/**
 * A copy of a product group that USDZ can hold: the USDZ exporter only knows MeshStandardMaterial, one material per mesh.
 * Meshes with a material array (two-colour members) are split by material group; basic (flat) materials become standard ones;
 * invisible meshes are dropped. Geometry and textures are shared with the original (nothing is copied twice).
 */
function arSafeClone(group) {
  const copy = group.clone();
  // A colour map the exporter can read: it only takes images it can draw (picture, canvas, bitmap), not raw data textures.
  const readable = (t) => !!t && !!t.image && (t.image instanceof HTMLImageElement || t.image instanceof HTMLCanvasElement || (typeof ImageBitmap !== 'undefined' && t.image instanceof ImageBitmap) || (typeof OffscreenCanvas !== 'undefined' && t.image instanceof OffscreenCanvas));
  const swap = (m) => {
    if (m.isMeshStandardMaterial) {
      if (!m.map || readable(m.map)) return m;
      const n = m.clone(); n.map = null; return n; // an unreadable texture: the plain colour stands for it
    }
    const n = new THREE.MeshStandardMaterial({ color: m.color ?? 0xffffff, map: readable(m.map) ? m.map : null, roughness: 0.8, transparent: !!m.transparent, opacity: m.opacity ?? 1 });
    return n;
  };
  const drop = [];
  copy.traverse((o) => {
    if (o.userData?.glow) { drop.push(o); return; } // halos of the LEDs: an effect of the view, not part of the product
    if (!o.isMesh) return;
    if (Array.isArray(o.material)) {
      const g = o.geometry;
      const parts = new THREE.Group();
      parts.position.copy(o.position); parts.quaternion.copy(o.quaternion); parts.scale.copy(o.scale);
      for (const grp of g.groups) {
        const mat = o.material[grp.materialIndex];
        if (!mat || mat.visible === false) continue;
        const sub = new THREE.BufferGeometry();
        if (g.index) {
          sub.setAttribute('position', g.getAttribute('position'));
          if (g.getAttribute('normal')) sub.setAttribute('normal', g.getAttribute('normal'));
          if (g.getAttribute('uv')) sub.setAttribute('uv', g.getAttribute('uv'));
          sub.setIndex(Array.from(g.index.array.subarray(grp.start, grp.start + grp.count)));
        } else {
          for (const name of ['position', 'normal', 'uv']) {
            const a = g.getAttribute(name);
            if (!a) continue;
            sub.setAttribute(name, new THREE.BufferAttribute(a.array.slice(grp.start * a.itemSize, (grp.start + grp.count) * a.itemSize), a.itemSize));
          }
        }
        parts.add(new THREE.Mesh(sub, swap(mat)));
      }
      o.parent.add(parts);
      drop.push(o);
    } else if (o.material.visible === false) drop.push(o);
    else o.material = swap(o.material);
  });
  for (const o of drop) o.parent.remove(o);
  return copy;
}
