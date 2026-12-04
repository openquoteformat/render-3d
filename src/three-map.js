// Maps scene-graph descriptions (see scene.js) to three.js objects.
// This is the only module, with viewer.js, that depends on three.js / the DOM.

import * as THREE from 'three';
import { extrude, slab } from './extrude.js';

const K = 0.001; // millimetres -> metres

// --- procedural textures (small canvases, created lazily and cached) --------

const texCache = new Map();

function canvasTexture(key, size, paint, repeat = 1) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

/** Woven fabric: a fine grid of threads (multiplied with the base colour), `cell` mm per thread pair, on a face of `w` x `h` mm. */
function weaveTexture(cell, w, h) {
  const t = canvasTexture('weave', 32, (g, s) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, s, s);
    g.fillStyle = 'rgba(0,0,0,0.30)'; // dark gaps between the threads
    g.fillRect(0, 0, s, 4); g.fillRect(0, 0, 4, s);
    g.fillStyle = 'rgba(0,0,0,0.10)'; // slight relief of the crossing threads
    g.fillRect(16, 0, 8, s); g.fillRect(0, 16, s, 8);
  }).clone();
  t.repeat.set(Math.max(1, w / cell), Math.max(1, h / cell));
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Grey wood grain (multiplied with the base colour). */
function woodTexture() {
  return canvasTexture('wood', 256, (g, s) => {
    g.fillStyle = '#e4e4e4';
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 90; i++) {
      const y = Math.random() * s;
      const v = 150 + Math.floor(Math.random() * 90);
      g.strokeStyle = `rgba(${v},${v},${v},0.5)`;
      g.lineWidth = 0.5 + Math.random() * 2.2;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(s * 0.3, y + (Math.random() - 0.5) * 8, s * 0.6, y + (Math.random() - 0.5) * 8, s, y);
      g.stroke();
    }
  });
}

/** Fine noise used as bump map for the "textured" finish. */
function noiseTexture() {
  return canvasTexture('noise', 128, (g, s) => {
    const img = g.createImageData(s, s);
    for (let i = 0; i < s * s; i++) {
      const v = 110 + Math.floor(Math.random() * 90);
      img.data.set([v, v, v, 255], i * 4);
    }
    g.putImageData(img, 0, 0);
  }, 6);
}

// --- materials ---------------------------------------------------------------

/** Creates a three.js material from a description material entry. */
export function createMaterial(def) {
  if (def.role === 'glass') {
    const frosted = !!def.frosted;
    // The inner pane of a double-glazing unit is a little clearer and less reflective than the outer one.
    const inner = !!def.inner;
    return new THREE.MeshPhysicalMaterial({
      color: def.color,
      transparent: true,
      opacity: frosted ? (inner ? 0.5 : 0.7) : (0.14 + (1 - def.gloss) * 0.2) * (inner ? 0.8 : 1),
      roughness: frosted ? 0.7 : Math.max(0.02, (1 - def.gloss) * 0.35),
      metalness: 0,
      envMapIntensity: 0.6 + def.gloss * 1.6,
      specularIntensity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }
  if (def.invisible) return new THREE.MeshBasicMaterial({ visible: false });
  if (def.flat) {
    if (!def.gradient) return new THREE.MeshBasicMaterial({ color: def.color });
    const t = canvasTexture(`grad:${def.gradient}`, 64, (g, s) => {
      const gr = g.createLinearGradient(0, 0, 0, s);
      gr.addColorStop(0, def.gradient[0]);
      gr.addColorStop(1, def.gradient[1]);
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
    });
    return new THREE.MeshBasicMaterial({ map: t });
  }
  if (def.emissive) {
    return new THREE.MeshStandardMaterial({ color: def.color, emissive: def.color, emissiveIntensity: 3, roughness: 0.4 });
  }
  const params = { color: def.color, roughness: 0.55, metalness: 0 };
  switch (def.finish) {
    case 'matt': params.roughness = 0.9; break;
    case 'gloss': params.roughness = 0.2; break;
    case 'textured': params.roughness = 0.8; params.bumpMap = noiseTexture(); params.bumpScale = 0.6; break;
    case 'wood': params.roughness = 0.7; params.map = woodTexture(); break;
    default: params.roughness = 0.5; // satin
  }
  if (def.weave) params.map = weaveTexture(def.weave.cell, def.weave.w, def.weave.h);
  if (def.opacity !== undefined && !def.role) { params.transparent = true; params.opacity = def.opacity; params.depthWrite = false; params.side = THREE.DoubleSide; } // see-through fabric
  if (def.metal) { params.metalness = 0.85; params.roughness = 0.32; params.envMapIntensity = 1.6; }
  return new THREE.MeshStandardMaterial(params);
}

export function createMaterials(defs) {
  const out = {};
  for (const [k, d] of Object.entries(defs)) out[k] = createMaterial(d);
  return out;
}

// --- nodes -----------------------------------------------------------------------

const AXIS_ROT = { x: [0, 0, -Math.PI / 2], y: [0, 0, 0], z: [Math.PI / 2, 0, 0] }; // CylinderGeometry runs along y

/** Soft shadow texture: alpha 1 (or 0 with `hole`) inside the centred rect, fading to 0 at the border of the size. */
function shadowTexture(size, rect, hole) {
  const key = `shadow:${size}:${rect}:${hole}`;
  if (texCache.has(key)) return texCache.get(key);
  const k = Math.min(1, 256 / Math.max(size[0], size[1]));
  const cw = Math.max(8, Math.round(size[0] * k)), ch = Math.max(8, Math.round(size[1] * k));
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  {
    const g = c.getContext('2d');
    const img = g.createImageData(cw, ch);
    const soft = Math.max(1e-6, (size[0] - rect[0]) / 2, (size[1] - rect[1]) / 2);
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const px = (x + 0.5) / cw * size[0] - size[0] / 2, py = (y + 0.5) / ch * size[1] - size[1] / 2;
        // signed distance to the rect (negative inside)
        const dx = Math.abs(px) - rect[0] / 2, dy = Math.abs(py) - rect[1] / 2;
        const d = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
        let a = d <= 0 ? 1 : Math.max(0, 1 - d / soft) ** 2;
        if (hole) a = d <= 0 ? 0 : a;
        const i = (y * cw + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = 0;
        img.data[i + 3] = Math.round(a * 255);
      }
    }
    g.putImageData(img, 0, 0);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

const BOX_FACES = ['+x', '-x', '+y', '-y', '+z', '-z']; // BoxGeometry group order

/** Builds a THREE.Group for a description. Meshes carry userData.mat (material key) and userData.mats (all keys, for multi-material meshes). */
export function buildObject(desc) {
  const mats = createMaterials(desc.materials);
  const pos = (o, p) => o.position.set(p[0] * K, p[1] * K, p[2] * K);
  const finish = (mesh, n, keys) => {
    mesh.name = n.name;
    mesh.userData.mat = keys[0];
    mesh.userData.mats = keys;
    mesh.userData.part = n.part;
    const def = desc.materials[keys[0]];
    const glass = def?.role === 'glass';
    // Small round hardware parts do not take part in the shadow map: at their size it only produces banded acne.
    const small = n.part === 'hinge' || n.part === 'handle' || n.part === 'spacer';
    mesh.castShadow = !glass && !def?.emissive && !small;
    mesh.receiveShadow = !glass && !small;
    if (glass) mesh.renderOrder = 2; // draw transparent glass after opaque parts
    mesh.material = keys.length > 1 ? keys.map((k) => mats[k]) : mats[keys[0]];
    return mesh;
  };
  const make = (n) => {
    if (n.kind === 'group') {
      const g = new THREE.Group();
      g.name = n.name;
      g.position.set(n.position[0] * K, n.position[1] * K, n.position[2] * K);
      g.rotation.set(...n.rotation);
      n.children.forEach((c) => g.add(make(c)));
      return g;
    }
    if (n.kind === 'light') {
      const l = new THREE.PointLight(n.color, n.intensity, n.distance * K, 1.5);
      pos(l, n.position);
      return l;
    }
    if (n.kind === 'extrusion') {
      // Vertices are absolute in the parent frame (see extrude.js): the mesh stays at the group origin.
      const m = extrude(n);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(m.positions.map((x) => x * K), 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(m.normals, 3));
      geo.setIndex(m.indices);
      for (const gr of m.groups) geo.addGroup(gr.start, gr.count, gr.material);
      const keys = m.groups.some((gr) => gr.material === 1) ? [n.material, n.material2 ?? n.material] : [n.material];
      return finish(new THREE.Mesh(geo, undefined), n, keys);
    }
    if (n.kind === 'slab') {
      const m = slab({ outer: n.outer, hole: n.hole, z0: n.z0, z1: n.z1 });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(m.positions.map((x) => x * K), 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(m.normals, 3));
      // Planar UVs from the face position, so the textured wall finish has no stretching on the large front.
      const uv = [];
      for (let i = 0; i < m.positions.length; i += 3) uv.push(m.positions[i] / 1000 * 2, m.positions[i + 1] / 1000 * 2);
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(m.indices);
      for (const gr of m.groups) geo.addGroup(gr.start, gr.count, gr.material);
      return finish(new THREE.Mesh(geo, undefined), n, [n.material, n.material2 ?? n.material]);
    }
    if (n.kind === 'cylinder') {
      const geo = new THREE.CylinderGeometry((n.radiusEnd ?? n.radius) * K, n.radius * K, n.height * K, n.segments ?? 32, 1);
      const mesh = finish(new THREE.Mesh(geo, undefined), n, [n.material]);
      pos(mesh, n.position);
      mesh.rotation.set(...AXIS_ROT[n.axis]);
      return mesh;
    }
    if (n.kind === 'sphere') {
      const geo = new THREE.SphereGeometry(1, 20, 14);
      geo.scale(n.radii[0] * K, n.radii[1] * K, n.radii[2] * K);
      const mesh = finish(new THREE.Mesh(geo, undefined), n, [n.material]);
      pos(mesh, n.position);
      return mesh;
    }
    if (n.kind === 'decal') {
      const def = desc.materials[n.material];
      const mat = new THREE.MeshBasicMaterial({
        color: 0x000000, map: shadowTexture(n.size, n.rect, n.hole), transparent: true, opacity: def.opacity ?? 0.3,
        depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(n.size[0] * K, n.size[1] * K), mat);
      mesh.name = n.name;
      mesh.userData.part = n.part;
      mesh.userData.decal = true;
      mesh.renderOrder = 1;
      pos(mesh, n.position);
      if (n.axis === 'y') mesh.rotation.x = -Math.PI / 2;
      return mesh;
    }
    const geo = new THREE.BoxGeometry(n.size[0] * K, n.size[1] * K, n.size[2] * K);
    const keys = n.faces ? BOX_FACES.map((f) => n.faces[f] ?? n.material) : [n.material];
    const mesh = finish(new THREE.Mesh(geo, undefined), n, keys);
    pos(mesh, n.position);
    return mesh;
  };
  const root = make(desc.root);
  root.userData.materials = mats;
  return root;
}

/** Replaces the materials of an existing object in place (geometry untouched). */
export function applyMaterials(obj, defs) {
  const old = obj.userData.materials ?? {};
  const fresh = createMaterials(defs);
  obj.traverse((o) => {
    const keys = o.userData.mats;
    if (o.isMesh && keys && keys.every((k) => fresh[k])) o.material = keys.length > 1 ? keys.map((k) => fresh[k]) : fresh[keys[0]];
  });
  Object.values(old).forEach((m) => m.dispose());
  obj.userData.materials = fresh;
}

/** Frees geometries and materials of an object. */
export function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.userData.decal) o.material.dispose();
  });
  Object.values(obj.userData.materials ?? {}).forEach((m) => m.dispose());
}
