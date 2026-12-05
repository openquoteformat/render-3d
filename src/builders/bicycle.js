// Bicycle builder: diamond frame of round tubes, two spoked wheels (tyre, rim, hub, spokes), fork, handlebar (swept-back for
// the city, drop bars for the race), saddle, drivetrain, optional mudguards, rack with panniers and dynamo lights.
//
// Frame: the bike heads towards +x and its drive side (right) is at +z, so the default camera sees the drive side. y = 0 is the ground,
// the wheels are centred on x = 0. Everything is built in the side plane (x, y) from the frame geometry (angles and tube lengths), then
// bars are placed at z offsets.

import { MaterialSet, box, cylinder, decal, group, sphere, torus, tube, boxFromCorners } from '../scene.js';
import { normalizeBicycle } from '../families/bicycle.js';
import { NORMALIZED } from '../normalize.js';

const RAD = Math.PI / 180;
const SEAT_TUBE = { s: 480, m: 540, l: 590 }; // mm, centre to top
const TOP_TUBE = { city: { s: 540, m: 565, l: 590 }, race: { s: 520, m: 545, l: 570 } }; // horizontal reach of the top tube
const TYRE_R = { road: 12, touring: 20, studded: 23 }; // tyre section radius
const RIM = { alu: { r: 9, flat: 1.15 }, carbon: { r: 15, flat: 0.8 } }; // rim section radius and width factor

const pt = (x, y, z = 0) => [x, y, z];
const add = (a, b) => a.map((v, i) => v + b[i]);
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** The 2D geometry of the frame (mm), from the BB at x = 0. */
export function frameGeometry(v) {
  const race = v.usage === 'race';
  const R = v.outerDiameter / 2;
  const drop = race ? 68 : 70;
  const cs = race ? 410 : 440; // chainstay length
  const sa = (race ? 73 : 72) * RAD, ha = (race ? 73 : 71) * RAD; // seat and head tube angles
  const L = SEAT_TUBE[v.frameSize] + (race ? 10 : 0), HL = race ? 110 : 130;
  const BB = pt(0, R - drop);
  const RA = pt(-Math.sqrt(cs * cs - drop * drop), R);
  const S = pt(-L * Math.cos(sa), BB[1] + L * Math.sin(sa));
  const Ht = pt(S[0] + TOP_TUBE[v.usage][v.frameSize], S[1]);
  const Hb = pt(Ht[0] + HL * Math.cos(ha), Ht[1] - HL * Math.sin(ha));
  const FA = pt(Hb[0] + (Hb[1] - R) / Math.tan(ha) + 42, R); // front axle: the steering axis reaches the ground line, plus the fork offset
  const up = pt(-Math.cos(ha), Math.sin(ha)); // along the steering axis, upwards
  return { R, drop, BB, RA, S, Ht, Hb, FA, up, sa, ha, race };
}

export function buildBicycle(input) {
  const v = input[NORMALIZED] ? input : normalizeBicycle(input);
  const g = frameGeometry(v);
  const { R, BB, RA, S, Ht, Hb, FA, up, sa, race } = g;
  const mats = new MaterialSet();
  mats.add('frame', v.color, { clearcoat: v.color.finish === 'gloss' ? 0.9 : 0 });
  mats.add('alu', { hex: '#c6c9cc', finish: 'satin' }, { metal: true, tex: 'brushed', rough: 0.35 });
  mats.add('spoke', { hex: '#d4d7da', finish: 'satin' }, { metal: true, rough: 0.3 });
  mats.add('rim', v.rim === 'carbon' ? { hex: '#16181b', finish: 'gloss' } : { hex: '#c6c9cc', finish: 'satin' }, v.rim === 'carbon' ? { clearcoat: 1, metalness: 0.25, rough: 0.3 } : { metal: true, rough: 0.28 });
  const tt = `tread-${v.tyre}`;
  const tr = TYRE_R[v.tyre];
  mats.add('tyre', { hex: '#1b1c1e', finish: 'matt' }, { tex: tt, repeat: [Math.round((2 * Math.PI * (R - tr)) / 100), 1], offset: [0, 0.5], rough: 0.85 });
  mats.add('dark', { hex: '#1a1c1f', finish: 'matt' });
  mats.add('chain', { hex: '#35383c', finish: 'satin' }, { metal: true, rough: 0.5 });
  mats.add('chainring', { hex: '#2e3135', finish: 'satin' }, { metal: true, rough: 0.4 });
  mats.add('grip', race ? { hex: '#17181a', finish: 'matt' } : { hex: '#5a3a28', finish: 'satin' }, { tex: 'leather', repeat: [10, 3] });
  mats.add('saddle', race ? { hex: '#1c1d20', finish: 'satin' } : { hex: '#4a2f22', finish: 'satin' }, { tex: 'leather', repeat: [14, 10] });
  mats.add('chrome', { hex: '#e4e7ea', finish: 'gloss' }, { metal: true, rough: 0.12, envIntensity: 2.2 });
  mats.add('mudguard', v.color, { clearcoat: 0.6 });
  mats.add('pannier', { hex: '#2d4458', finish: 'matt' }, { tex: 'fabric' });
  mats.add('pannier2', { hex: '#223545', finish: 'matt' }, { tex: 'fabric' });
  mats.add('lamp', { hex: '#fff4d8', finish: 'matt' }, { emissive: true });
  mats.add('taillight', { hex: '#ff2a1f', finish: 'matt' }, { emissive: true });
  const c = [];

  // --- frame (centre plane z = 0, stays at z = +-) ---
  const T = (name, a, b, r, part = 'frame', m = 'frame') => c.push(tube(name, a, b, r, m, part, 16));
  T('tube.seat', BB, S, 16);
  T('tube.top', add(S, pt(-4, 0)), Ht, 17);
  T('tube.down', BB, Hb, 21);
  T('tube.head', Hb, Ht, 23);
  c.push(sphere('bb.shell', [26, 26, 38], [BB[0], BB[1], 0], 'frame', 'frame'));
  for (const s of [-1, 1]) {
    T(`stay.chain${s}`, add(BB, pt(0, 0, s * 40)), add(RA, pt(0, 0, s * 56)), 9);
    T(`stay.seat${s}`, add(lerp(BB, S, 0.9), pt(0, 0, s * 20)), add(RA, pt(0, 0, s * 56)), 7);
    c.push(sphere(`dropout.rear${s}`, [13, 17, 7], add(RA, pt(0, 0, s * 56)), 'frame', 'frame'));
  }
  // Fork: crown just under the head tube, two blades with a slight forward curve down to the dropouts.
  const crown = add(Hb, pt(15 * -up[0], 15 * -up[1]));
  for (const s of [-1, 1]) {
    const mid = add(lerp(crown, FA, 0.55), pt(12, 0));
    T(`fork.upper${s}`, add(crown, pt(0, 0, s * 52)), add(mid, pt(0, 0, s * 52)), 11);
    T(`fork.lower${s}`, add(mid, pt(0, 0, s * 52)), add(FA, pt(0, 0, s * 50)), 8.5);
    c.push(sphere(`dropout.front${s}`, [12, 15, 7], add(FA, pt(0, 0, s * 50)), 'frame', 'frame'));
  }
  c.push(box('fork.crown', [34, 22, 120], [crown[0], crown[1], 0], 'frame', 'frame'));

  // --- seat post, saddle ---
  const post = (len) => add(S, pt(-Math.cos(sa) * len, Math.sin(sa) * len));
  const pTop = post(race ? 150 : 130);
  T('seatpost', add(S, pt(0, -10)), pTop, 13.5, 'seatpost', 'alu');
  c.push(tube('seat.clamp', add(S, pt(Math.cos(sa) * 8, -Math.sin(sa) * 8)), add(S, pt(-Math.cos(sa) * 14, Math.sin(sa) * 14)), 18, 'dark', 'frame'));
  const sy = pTop[1] + 24;
  c.push(sphere('saddle.rear', race ? [78, 22, 66] : [85, 28, 88], [pTop[0] - 22, sy, 0], 'saddle', 'saddle'));
  c.push(sphere('saddle.mid', race ? [70, 17, 40] : [75, 22, 55], [pTop[0] + 52, sy - 1, 0], 'saddle', 'saddle'));
  c.push(sphere('saddle.nose', race ? [55, 14, 24] : [58, 17, 32], [pTop[0] + 118, sy - 2, 0], 'saddle', 'saddle'));
  for (const s of [-1, 1]) c.push(tube(`saddle.rail${s}`, [pTop[0] - 60, sy - 18, s * 30], [pTop[0] + 125, sy - 14, s * 14], 3.5, 'dark', 'saddle'));

  // --- handlebar ---
  const stemTop = add(Ht, pt(up[0] * (race ? 38 : 120), up[1] * (race ? 38 : 120)));
  T('steerer', add(Ht, pt(up[0] * -2, up[1] * -2)), stemTop, 14, 'stem', 'alu');
  c.push(tube('headset', Ht, add(Ht, pt(up[0] * 14, up[1] * 14)), 27, 'dark', 'headset'));
  const Bc = add(stemTop, pt(race ? 92 : 78, race ? -6 : 8));
  c.push(tube('stem', stemTop, Bc, 13, 'alu', 'stem'));
  const barR = race ? 12 : 11;
  for (const s of [-1, 1]) {
    const P = race
      ? [pt(Bc[0], Bc[1], s * 15), pt(Bc[0], Bc[1], s * 200), pt(Bc[0] + 82, Bc[1] - 22, s * 208), pt(Bc[0] + 104, Bc[1] - 92, s * 212), pt(Bc[0] + 62, Bc[1] - 150, s * 214), pt(Bc[0] - 22, Bc[1] - 150, s * 214)]
      : [pt(Bc[0], Bc[1], s * 12), pt(Bc[0] + 12, Bc[1] + 6, s * 200), pt(Bc[0] - 80, Bc[1] + 24, s * 285), pt(Bc[0] - 95, Bc[1] + 26, s * 345)];
    const m = race ? 'grip' : 'chrome';
    for (let k = 0; k < P.length - 1; k++) {
      // On the city bar the outer 90 mm are covered by the grip; the rest is bare chrome.
      c.push(tube(`bar${s}.${k}`, P[k], P[k + 1], barR, race ? 'grip' : (k === P.length - 2 ? 'grip' : m), 'handlebar'));
      c.push(sphere(`bar${s}.joint${k}`, [barR, barR, barR], P[k + 1], race ? 'grip' : 'chrome', 'handlebar'));
    }
    if (!race) {
      const e = P[3];
      c.push(cylinder(`grip${s}`, { radius: 16, height: 120, axis: 'z', segments: 20 }, [e[0], e[1], s * 285], 'grip', 'grip'));
      // Brake lever under the grip, brake body clamped to the bar.
      c.push(tube(`lever${s}`, [e[0] + 8, e[1] - 12, s * 215], [e[0] + 92, e[1] - 34, s * 222], 5, 'chrome', 'lever'));
      c.push(box(`lever.body${s}`, [30, 22, 26], [e[0] + 4, e[1] - 4, s * 215], 'dark', 'lever'));
    } else {
      c.push(sphere(`hood${s}`, [44, 26, 24], add(P[2], pt(6, -6)), 'grip', 'lever'));
    }
  }
  if (!race) c.push(cylinder('bell', { radius: 24, radiusEnd: 14, height: 18, axis: 'y', segments: 24 }, [Bc[0] - 20, Bc[1] + 28, -95], 'chrome', 'bell'));

  // --- drivetrain (drive side = +z) ---
  const ringR = race ? 105 : 90, cog = race ? 40 : 36;
  // Chainring: a toothed ring (a thin torus) on five spider arms.
  c.push(torus('chainring', { radius: ringR - 4, tube: 4, axis: 'z', segments: 48, flat: 1.2 }, [BB[0], BB[1], 46], 'chainring', 'chainring'));
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * 2 * Math.PI + 0.3;
    c.push(tube(`chainring.arm${k}`, [BB[0], BB[1], 50], [BB[0] + (ringR - 8) * Math.cos(a), BB[1] + (ringR - 8) * Math.sin(a), 48], 3.5, 'chainring', 'chainring', 8));
  }
  c.push(cylinder('chainring.hub', { radius: 24, height: 8, axis: 'z', segments: 24 }, [BB[0], BB[1], 50], 'alu', 'chainring'));
  c.push(cylinder('bb.axle', { radius: 11, height: 130, axis: 'z', segments: 16 }, [BB[0], BB[1], 0], 'alu', 'bb'));
  const ang = -28 * RAD, cr = 172;
  for (const s of [1, -1]) {
    const e = pt(BB[0] + s * cr * Math.cos(ang), BB[1] + s * cr * Math.sin(ang));
    c.push(tube(`crank${s}`, [BB[0], BB[1], s * 64], [e[0], e[1], s * 70], 10, 'alu', 'crank'));
    c.push(box(`pedal${s}`, [race ? 95 : 105, 16, 88], [e[0], e[1], s * 120], 'dark', 'pedal'));
    c.push(cylinder(`pedal.axle${s}`, { radius: 5, height: 56, axis: 'z', segments: 10 }, [e[0], e[1], s * 98], 'alu', 'pedal'));
  }
  c.push(tube('chain.top', [BB[0], BB[1] + ringR, 46], [RA[0], RA[1] + cog, 46], 3.2, 'chain', 'chain'));
  c.push(tube('chain.bottom', [BB[0], BB[1] - ringR, 46], [RA[0], RA[1] - cog, 46], 3.2, 'chain', 'chain'));

  // --- wheels ---
  const spokes = R > 335 ? 36 : 32;
  const rim = RIM[v.rim];
  const rimR = R - 2 * tr - rim.r + 4; // centre line of the rim section
  const wheel = (name, cx, driven) => {
    const w = [];
    w.push(torus(`${name}.tyre`, { radius: R - tr, tube: tr, axis: 'z', segments: 96 }, [0, 0, 0], 'tyre', 'tyre'));
    w.push(torus(`${name}.rim`, { radius: rimR, tube: rim.r, axis: 'z', segments: 96, flat: rim.flat }, [0, 0, 0], 'rim', 'rim'));
    w.push(cylinder(`${name}.hub`, { radius: 15, height: 74, axis: 'z', segments: 20 }, [0, 0, 0], 'alu', 'hub'));
    for (const s of [-1, 1]) w.push(cylinder(`${name}.flange${s}`, { radius: 27, height: 5, axis: 'z', segments: 24 }, [0, 0, s * 33], 'alu', 'hub'));
    w.push(cylinder(`${name}.axle`, { radius: 6, height: 128, axis: 'z', segments: 12 }, [0, 0, 0], 'alu', 'hub'));
    if (driven) w.push(cylinder(`${name}.cassette`, { radius: cog, radiusEnd: cog * 0.55, height: 34, axis: 'z', segments: 28 }, [0, 0, 46], 'chain', 'cassette'));
    if (!driven && v.dynamo) w.push(cylinder(`${name}.dynamo`, { radius: 31, height: 36, axis: 'z', segments: 24 }, [0, 0, 32], 'dark', 'dynamo'));
    const rs = rimR - rim.r + 3;
    for (let i = 0; i < spokes; i++) {
      const th = (i / spokes) * 2 * Math.PI, side = i % 2 ? 1 : -1;
      const ph = th + side * 0.5; // each spoke leaves the flange off-radial: the crossing pattern
      w.push(tube(`${name}.spoke${i}`, [rs * Math.cos(th), rs * Math.sin(th), 0], [27 * Math.cos(ph), 27 * Math.sin(ph), side * 33], 0.9, 'spoke', 'spoke', 6));
    }
    if (v.mudguards) {
      // Arc over the wheel built from short straight panels (the front one stops higher at the back, the rear one runs lower).
      const [a0, a1] = driven ? [22, 190] : [-4, 150];
      const N = 24, Rg = R + 9;
      for (let k = 0; k < N; k++) {
        const a = (a0 + ((k + 0.5) / N) * (a1 - a0)) * RAD;
        const len = Rg * ((a1 - a0) / N) * RAD * 1.04;
        w.push(group(`${name}.guard${k}`, [0, 0, 0], [box(`${name}.guard${k}.panel`, [2.5, len, 54], [Rg, 0, 0], 'mudguard', 'mudguard')], [0, 0, a]));
      }
    }
    return group(name, [cx, R, 0], w);
  };
  c.push(wheel('wheel.rear', RA[0], true));
  c.push(wheel('wheel.front', FA[0], false));

  // --- rack and panniers ---
  const ry = 2 * R + 38;
  if (v.panniers > 0) {
    const x0 = RA[0] - 70, x1 = RA[0] + 300;
    for (const s of [-1, 1]) {
      c.push(tube(`rack.rail${s}`, [x0, ry, s * 60], [x1, ry, s * 60], 4.5, 'alu', 'rack'));
      c.push(tube(`rack.strut.rear${s}`, [x0 + 8, ry, s * 60], [RA[0] - 4, R, s * 60], 4, 'alu', 'rack'));
      c.push(tube(`rack.strut.front${s}`, [x1, ry, s * 60], [RA[0] + 4, R + 20, s * 60], 4, 'alu', 'rack'));
    }
    for (let k = 0; k < 5; k++) c.push(box(`rack.slat${k}`, [14, 5, 136], [x0 + 20 + k * 80, ry + 3, 0], 'alu', 'rack'));
    const sides = v.panniers === 2 ? [1, -1] : [1]; // one pannier hangs on the drive (visible) side
    sides.forEach((s) => {
      const px = RA[0] + 115, py = ry - 8 - 120, pz = s * (60 + 56);
      c.push(box(`pannier${s}`, [290, 240, 100], [px, py, pz], 'pannier', 'pannier'));
      c.push(box(`pannier${s}.lid`, [296, 70, 106], [px, py + 120 - 32, pz], 'pannier2', 'pannier'));
      c.push(box(`pannier${s}.buckle`, [26, 40, 5], [px + 70, py + 120 - 62, pz + s * 60], 'chrome', 'pannier'));
    });
  }

  // --- dynamo lights ---
  if (v.dynamo) {
    const lx = Hb[0] + 62, ly = Hb[1] - 6;
    c.push(cylinder('headlight', { radius: 30, height: 56, axis: 'x', segments: 24 }, [lx, ly, 0], 'dark', 'headlight'));
    c.push(cylinder('headlight.lens', { radius: 25, height: 4, axis: 'x', segments: 24 }, [lx + 29, ly, 0], 'lamp', 'led'));
    c.push(box('taillight', [14, 38, 30], [S[0] - 30, S[1] + 58, 0], 'taillight', 'led'));
  }

  // Centre the wheelbase on x = 0.
  const xc = (RA[0] + FA[0]) / 2;
  return {
    materials: mats.map,
    root: group('bicycle', [-xc, 0, 0], c),
    meta: {
      kind: 'bicycle',
      frameSize: v.frameSize,
      wheelDiameter: v.wheelDiameter,
      wheelbase: Math.round(FA[0] - RA[0]),
      outerDiameter: v.outerDiameter,
      usage: v.usage,
      handlebar: race ? 'drop' : 'swept-back',
      mudguards: v.mudguards,
      panniers: v.panniers,
      rack: v.panniers > 0,
      rim: v.rim,
      dynamo: v.dynamo,
      tyre: v.tyre,
      spokeCount: spokes * 2,
    },
  };
}

/** Ground only: paved floor and soft contact shadows under the tyres. */
export function buildBicycleContext(root, bounds) {
  const mats = new MaterialSet();
  mats.add('floor', { hex: '#b9bcbd', finish: 'matt' }, { tex: 'concrete' });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.34 });
  const x0 = bounds.min[0] - 7000, x1 = bounds.max[0] + 7000, z0 = bounds.min[2] - 7000, z1 = bounds.max[2] + 7000;
  const cx = (bounds.min[0] + bounds.max[0]) / 2;
  const L = bounds.max[0] - bounds.min[0];
  const children = [
    boxFromCorners('floor', x0, -30, z0, x1, 0, z1, 'floor', 'floor'),
    decal('contact.bicycle', [L + 400, 400], [L * 0.85, 40], [cx, 0.6, 0], 'contact', { axis: 'y' }),
  ];
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta: { family: 'bicycle' } };
}
