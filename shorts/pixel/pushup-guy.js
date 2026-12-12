// Pixel-art push-up guy, drawn in code (v2: realistic proportions and more detail).
// Smooth shapes with banded shading at high resolution -> shrunk to a sprite -> snapped to a palette -> outlined -> blown up.
// node shorts/pixel/pushup-guy.js [down 0..1] [out.png] [--close]
const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs'); const path = require('path');

const SW = 960; const SH = 540; const PX = 3; const W = SW / PX; const H = SH / PX;
const G = 500; // floor line in source pixels

// ---- palette (each ramp light -> dark) ----
const R = {
  skin: ['#ffe0c4', '#f7c29c', '#e8a479', '#d08459', '#b0653f', '#86472b', '#5c2e1c'],
  shirt: ['#b9b7ac', '#a2a094', '#8b897d', '#747267', '#5d5b52', '#46453e', '#302f2b'],
  shorts: ['#55555d', '#424249', '#323238', '#24242a', '#18181c'],
  hair: ['#4a3a32', '#2f2622', '#1e1816', '#131010', '#0a0807'],
  shoe: ['#ffffff', '#eef0f3', '#d3d8de', '#aeb5bf', '#848c98'],
  sole: ['#c9c3b8', '#a29b8f'],
  eye: ['#f4efe8', '#1b1412', '#3a5a6a'],
  lip: ['#c9755a', '#a35540'],
  mat: ['#3f3735', '#302927', '#231e1c'],
  sweat: ['#eaf6ff', '#a8d4f0'],
};
const OUT = '#170f0c';
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const PAL = [...Object.values(R).flat(), OUT].map(hex);
const dark = (ramp, n) => ramp.slice(n).concat(Array(n).fill(ramp[ramp.length - 1]));

// ---- geometry helpers ----
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]; const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]; const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]); const norm = (a) => mul(a, 1 / len(a)); const lerp = (a, b, k) => a + (b - a) * k;
// a smooth closed curve through the points (Catmull-Rom)
function curve(c, pts, o = [0, 0]) {
  const n = pts.length; const p = (i) => add(pts[(i + n) % n], o); c.beginPath(); c.moveTo(...p(0));
  for (let i = 0; i < n; i++) { const p0 = p(i - 1); const p1 = p(i); const p2 = p(i + 1); const p3 = p(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  c.closePath();
}
const LIGHT = norm([-0.75, -1]); // direction towards the light (top-left)
// banded shading: darkest fill, then the same shape shifted towards the light, lighter each band
function shade(c, pts, ramp, size = 40, o = {}) {
  const bands = o.bands ?? [0.0, 0.18, 0.36, 0.56]; const base = o.base ?? 1;
  c.save(); curve(c, pts); c.clip();
  c.fillStyle = ramp[Math.min(ramp.length - 1, base + bands.length - 1 + (o.deep ?? 0))]; curve(c, pts); c.fill();
  bands.forEach((b, i) => { if (i === 0) return; c.fillStyle = ramp[base + bands.length - 1 - i]; curve(c, pts, mul(LIGHT, -size * b)); c.fill(); });
  c.restore();
  c.save(); curve(c, pts); c.clip(); c.fillStyle = ramp[base + bands.length - 1]; curve(c, pts, mul(LIGHT, -size * 1.0)); c.globalCompositeOperation = 'source-over'; c.restore();
  if (o.line !== false) { c.strokeStyle = ramp[ramp.length - 1]; c.lineWidth = 3; curve(c, pts); c.stroke(); }
}
// outline points of a limb from A to B with a width profile [[s, front, back], ...]; front = left of A->B
function limbPts(A, B, prof) {
  const d = sub(B, A); const L = len(d); const u = mul(d, 1 / L); const n = [-u[1], u[0]]; const f = []; const b = [];
  prof.forEach(([s, wf, wb]) => { const p = add(A, mul(d, s)); f.push(add(p, mul(n, wf))); b.unshift(add(p, mul(n, -wb))); });
  const capA = sub(A, mul(u, prof[0][1] * 0.5)); const capB = add(B, mul(u, prof[prof.length - 1][1] * 0.6));
  return [capA, ...f, capB, ...b];
}
const blob = (c, x, y, rx, ry, rot, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill(); };
const stroke = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach((p) => c.lineTo(...p)); c.stroke(); };

// ---- the pose ----
const O = [830, G - 30]; // ankle: the body pivots here
function pose(down) {
  const th = lerp(0.42, 0.13, down); const u = [-Math.cos(th), -Math.sin(th)]; const n = [Math.sin(th), -Math.cos(th)];
  const B = (d, h) => add(O, add(mul(u, d), mul(n, h))); // body frame: d along the body from the ankle, h up (back side)
  const thUp = 0.42; const shUp = add(O, add(mul([-Math.cos(thUp), -Math.sin(thUp)], 585), mul([Math.sin(thUp), -Math.cos(thUp)], -12)));
  const wrist = [shUp[0] - 2, G - 14]; const sh = B(585, -12);
  const L1 = 150; const L2 = 142; const v = sub(wrist, sh); const dd = Math.min(L1 + L2 - 0.5, len(v)); const a = Math.atan2(v[1], v[0]); const bb = Math.acos((L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd));
  const elbow = add(sh, [Math.cos(a - bb) * L1, Math.sin(a - bb) * L1]); // bends back towards the feet
  return { th, B, sh, elbow, wrist, down };
}

// ---- body parts ----
function shoe(c, P, ramp, sole) {
  const ank = P.B(0, 0); const toe = [ank[0] - 30, G - 4]; const heel = add(ank, [30, -2]); const a = norm(sub(heel, toe)); const b = [a[1], -a[0]]; // b: towards the shin side
  const S = (s, t) => add(toe, add(mul(a, s), mul(b, t))); const L = len(sub(heel, toe)) + 12;
  shade(c, [S(-4, 4), S(0, 34), S(L * 0.35, 46), S(L * 0.75, 50), S(L + 4, 44), S(L + 8, 12), S(L * 0.6, 0), S(L * 0.2, -2)], ramp, 34);
  c.save(); curve(c, [S(-6, -2), S(L * 0.5, -6), S(L + 8, 2), S(L + 10, 12), S(L * 0.5, 6), S(-2, 8)]); c.fillStyle = sole[0]; c.fill(); c.strokeStyle = sole[1]; c.lineWidth = 3; c.stroke(); c.restore();
  stroke(c, [S(L * 0.25, 18), S(L * 0.7, 24)], ramp[3], 4); stroke(c, [S(L * 0.15, 28), S(L * 0.35, 38)], ramp[4], 3); // side stripe and toe crease
  blob(c, ...S(L * 0.92, 46), 12, 6, Math.atan2(a[1], a[0]), ramp[4]); // collar opening
}
function leg(c, P, far) {
  const k = far ? 1 : 0; const sk = dark(R.skin, k + 1); const off = far ? [-10, -10] : [0, 0]; const B = (d, h) => add(P.B(d, h), off);
  const ank = B(0, 0); const knee = B(175, 2); const hip = B(345, 4);
  // calf: the back of the leg faces up, so the calf muscle bulges on the top side
  shade(c, limbPts(knee, ank, [[0, 26, 30], [0.22, 27, 42], [0.45, 23, 36], [0.75, 17, 20], [1, 15, 16]]), sk, 34, { line: false });
  if (!far) { stroke(c, [B(120, 30), B(60, 34)], sk[1], 4); stroke(c, [B(150, -22), B(90, -18)], sk[4], 3); } // calf highlight, shin edge
  shade(c, limbPts(hip, knee, [[0, 48, 50], [0.5, 40, 44], [1, 29, 31]]), sk, 40, { line: false });
  if (!far) shoe(c, P, R.shoe, R.sole); else shoe(c, { B }, dark(R.shoe, 2), R.sole);
  if (!far) stroke(c, [B(186, -26), B(168, -24)], sk[4], 3); // knee crease
}
function shorts(c, P) {
  const B = P.B; const pts = [B(252, -38), B(246, -4), B(256, 40), B(310, 54), B(370, 56), B(404, 50), B(408, -8), B(398, -52), B(330, -54), B(278, -50)];
  shade(c, pts, R.shorts, 44, { base: 0 });
  stroke(c, [B(258, 38), B(252, -36)], R.shorts[4], 4); // hem
  stroke(c, [B(310, -18), B(285, -44)], R.shorts[3], 4); stroke(c, [B(335, 28), B(300, 46)], R.shorts[3], 4); stroke(c, [B(360, 0), B(330, -30)], R.shorts[1], 3); // folds
}
function torso(c, P) {
  const B = P.B; const sh = R.shirt;
  // the shirt: flat back, chest hanging under the shoulders, a little sag at the belly
  const pts = [B(392, 54), B(450, 50), B(520, 62), B(570, 72), B(610, 56), B(628, 26), B(626, -32), B(600, -70), B(552, -84), B(490, -72), B(432, -66), B(386, -62), B(380, -4)];
  shade(c, pts, sh, 50);
  // gravity folds under the belly and across the back
  stroke(c, [B(470, -64), B(440, -40), B(420, -50)], sh[4], 4); stroke(c, [B(520, -70), B(500, -46)], sh[4], 4); stroke(c, [B(430, -30), B(470, -10)], sh[3], 3);
  stroke(c, [B(450, 44), B(540, 58)], sh[0], 4); stroke(c, [B(560, 64), B(600, 48)], sh[0], 3); // light along the back
  stroke(c, [B(392, 54), B(386, -60)], sh[5], 4); // hem over the shorts
  // neck
  shade(c, [B(612, 22), B(648, 18), B(660, -10), B(640, -36), B(612, -30)], R.skin, 24, { line: false });
  shade(c, [B(606, 30), B(626, 34), B(636, 0), B(626, -36), B(606, -30)], sh, 20); // collar
  stroke(c, [B(612, 28), B(630, 0), B(618, -32)], sh[5], 4);
}
function arm(c, P, far) {
  const k = far ? 2 : 0; const sk = dark(R.skin, k); const sh = dark(R.shirt, k); const off = far ? [26, -6] : [0, 0];
  const S = add(P.sh, off); const E = add(P.elbow, off); const Wr = add(P.wrist, far ? [30, 0] : [0, 0]);
  // forearm (front = side towards the head) and upper arm with biceps (front) and triceps (back)
  shade(c, limbPts(E, Wr, [[0, 25, 26], [0.22, 31, 27], [0.5, 24, 23], [0.85, 18, 18], [1, 17, 17]]), sk, 30, { line: false });
  shade(c, limbPts(S, E, [[0, 36, 38], [0.3, 33, 42], [0.62, 31, 36], [0.9, 25, 27], [1, 24, 25]]), sk, 34, { line: false });
  if (!far) { const m = add(S, mul(sub(E, S), 0.62)); const nn = norm([-(E[1] - S[1]), E[0] - S[0]]); stroke(c, [add(m, mul(nn, -22)), add(add(m, mul(sub(E, S), 0.2)), mul(nn, -18))], sk[4], 3); // triceps line
    const f = add(E, mul(sub(Wr, E), 0.25)); stroke(c, [add(f, mul(nn, 18)), add(f, [0, 30])], sk[1], 4); // forearm highlight
    stroke(c, [add(E, [6, 4]), add(E, [14, 12])], sk[5], 3); } // elbow crease
  // sleeve over the top half of the upper arm
  const sl = add(S, mul(sub(E, S), 0.46)); shade(c, limbPts(add(S, mul(sub(S, E), 0.12)), sl, [[0, 46, 50], [0.6, 44, 48], [1, 41, 45]]), sh, 36);
  stroke(c, [add(sl, mul(norm([-(E[1] - S[1]), E[0] - S[0]]), 40)), add(sl, mul(norm([-(E[1] - S[1]), E[0] - S[0]]), -44))], sh[5], 4);
  // hand flat on the floor, fingers forward
  const hp = [[Wr[0] + 22, G - 2], [Wr[0] + 18, G - 22], [Wr[0] - 6, G - 26], [Wr[0] - 40, G - 16], [Wr[0] - 66, G - 8], [Wr[0] - 70, G - 2]];
  shade(c, hp, sk, 16, { line: false });
  if (!far) for (let i = 0; i < 3; i++) stroke(c, [[Wr[0] - 34 - i * 10, G - 12 + i * 2], [Wr[0] - 46 - i * 9, G - 4]], sk[4], 2); // knuckles / finger gaps
}
function head(c, P) {
  const hc = P.B(705, -8); const ang = -0.62 + P.th * 0.9; // looking at the floor in front
  c.save(); c.translate(...hc); c.rotate(ang); c.scale(0.9, 0.9); const sk = R.skin;
  // the head facing left: skull, jaw, nose, lips, chin
  const face = [[30, -70], [58, -40], [62, 0], [44, 34], [20, 58], [-14, 70], [-42, 68], [-50, 56], [-58, 46], [-55, 40], [-60, 34], [-58, 28], [-70, 16], [-62, 0], [-58, -16], [-54, -38], [-30, -66]];
  shade(c, face, sk, 44);
  stroke(c, [[-20, 66], [8, 56], [34, 36]], sk[5], 3); // jaw line
  // ear
  curve(c, [[12, -10], [28, -16], [34, 4], [26, 22], [14, 18], [16, 4]]); c.fillStyle = sk[2]; c.fill(); c.strokeStyle = sk[5]; c.lineWidth = 3; c.stroke(); stroke(c, [[22, -6], [26, 8], [20, 14]], sk[4], 3);
  // eye: white, iris looking forward-down, lid, lashes; thick brow
  curve(c, [[-50, -10], [-40, -16], [-30, -12], [-40, -4]]); c.fillStyle = R.eye[0]; c.fill(); blob(c, -45, -9, 4, 5, 0, R.eye[1]); stroke(c, [[-52, -12], [-40, -18], [-28, -14]], R.hair[3], 3);
  curve(c, [[-60, -24], [-44, -32], [-20, -30], [-18, -24], [-44, -24]]); c.fillStyle = R.hair[2]; c.fill();
  stroke(c, [[-58, -6], [-56, 6]], sk[4], 2); // eye socket shadow
  // nose and nostril, lips clenched (teeth showing), chin dimple
  stroke(c, [[-62, 12], [-60, 22]], sk[4], 3); blob(c, -58, 24, 3, 2, 0, sk[5]);
  curve(c, [[-60, 32], [-52, 30], [-46, 34], [-52, 38], [-58, 37]]); c.fillStyle = R.eye[0]; c.fill(); stroke(c, [[-60, 32], [-46, 34]], R.lip[1], 2); stroke(c, [[-58, 38], [-47, 36]], R.lip[0], 3);
  // sweat
  blob(c, -12, -38, 4, 7, 0.3, R.sweat[0]); blob(c, 2, 24, 3, 5, 0, R.sweat[0]); blob(c, -24, 4, 2.5, 4, 0, R.sweat[1]);
  // hair: a full swept-back top with volume over the forehead, short faded sides
  // hair: lifted at the front (a quiff), swept back over the crown, short at the sides and nape
  const hair = [[-50, -40], [-66, -58], [-66, -82], [-46, -106], [-10, -112], [28, -102], [58, -82], [74, -52], [74, -20], [64, 6], [52, 14], [46, -2], [36, -22], [20, -32], [2, -30], [-12, -38], [-30, -40], [-42, -46]];
  shade(c, hair, R.hair, 50, { base: 0, bands: [0, 0.16, 0.34, 0.6] });
  // strands: long curves from the front lock back to the crown, alternating light and dark
  for (let i = 0; i < 8; i++) { const y0 = -96 + i * 7; stroke(c, [[-60 + i * 3, y0], [-24 + i * 4, y0 - 10 + i * 2], [20 + i * 4, y0 - 2 + i * 3], [52 + i * 2, y0 + 18 + i * 4]], i % 2 ? R.hair[3] : R.hair[0], i % 2 ? 2 : 3); }
  stroke(c, [[-62, -70], [-58, -52], [-48, -46]], R.hair[1], 3); // the front lock falling forward
  // faded sides above the ear, skin showing through
  c.save(); curve(c, [[28, -22], [54, -8], [52, 12], [38, 6], [22, -12]]); c.fillStyle = R.skin[3]; c.globalAlpha = 0.45; c.fill(); c.restore();
  // cheekbone and jaw shading
  stroke(c, [[-34, 6], [-20, 20]], sk[3], 3); stroke(c, [[-12, 44], [14, 40]], sk[4], 3);
  c.restore();
}

function drawSource(c, down) {
  const P = pose(down);
  // mat
  c.fillStyle = R.mat[1]; c.beginPath(); c.moveTo(110, G + 2); c.lineTo(900, G + 2); c.lineTo(930, G + 26); c.lineTo(80, G + 26); c.fill(); c.fillStyle = R.mat[0]; c.fillRect(110, G - 1, 790, 4); c.fillStyle = R.mat[2]; c.fillRect(80, G + 22, 850, 4);
  arm(c, P, true); leg(c, P, true); leg(c, P, false); shorts(c, P); torso(c, P); head(c, P); arm(c, P, false);
}

// shrink, snap to the palette, outline
function sprite(down) {
  const src = createCanvas(SW, SH); drawSource(src.getContext('2d'), down);
  const small = createCanvas(W, H); const s = small.getContext('2d'); s.imageSmoothingEnabled = true; s.imageSmoothingQuality = 'high'; s.drawImage(src, 0, 0, W, H);
  const img = s.getImageData(0, 0, W, H); const d = img.data; const solid = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) { const a = d[i * 4 + 3]; if (a < 120) { d[i * 4 + 3] = 0; continue; } solid[i] = 1; const r = d[i * 4] * 255 / a; const g = d[i * 4 + 1] * 255 / a; const b = d[i * 4 + 2] * 255 / a;
    let best = 0; let bd = 1e9; PAL.forEach((q, j) => { const e = (q[0] - r) ** 2 * 0.3 + (q[1] - g) ** 2 * 0.59 + (q[2] - b) ** 2 * 0.11; if (e < bd) { bd = e; best = j; } });
    d[i * 4] = PAL[best][0]; d[i * 4 + 1] = PAL[best][1]; d[i * 4 + 2] = PAL[best][2]; d[i * 4 + 3] = 255; }
  const ol = hex(OUT); const out = new Uint8ClampedArray(d);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (solid[i]) continue; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([u, v]) => { const xx = x + u; const yy = y + v; return xx >= 0 && yy >= 0 && xx < W && yy < H && solid[yy * W + xx]; })) { out[i * 4] = ol[0]; out[i * 4 + 1] = ol[1]; out[i * 4 + 2] = ol[2]; out[i * 4 + 3] = 255; } }
  img.data.set(out); s.putImageData(img, 0, 0); return small;
}

module.exports = { sprite, W, H };

if (require.main === module) {
  const down = Number(process.argv[2] ?? 0.2); const file = process.argv[3] || path.join(__dirname, '..', 'out', 'pixel-pushup-test.png'); const close = process.argv.includes('--close');
  const F = createCanvas(1080, 1920); const c = F.getContext('2d');
  const bg = createCanvas(270, 480); const b = bg.getContext('2d'); const wall = b.createLinearGradient(0, 0, 0, 480); wall.addColorStop(0, '#241a17'); wall.addColorStop(1, '#3a2b25'); b.fillStyle = wall; b.fillRect(0, 0, 270, 480);
  b.fillStyle = '#1f1714'; b.fillRect(0, 292, 270, 8); b.fillStyle = '#2d221e'; b.fillRect(0, 300, 270, 180); for (let i = 0; i < 50; i++) { b.fillStyle = 'rgba(255,240,220,0.07)'; b.fillRect((i * 53) % 270, (i * 97) % 280, 1, 1); }
  c.imageSmoothingEnabled = false; c.drawImage(bg, 0, 0, 1080, 1920);
  const spr = sprite(down);
  if (close) c.drawImage(spr, 0, 0, 150, 120, -40, 700, 150 * 8, 120 * 8); else { const sc = 3.4; c.drawImage(spr, (1080 - W * sc) / 2, 1360 - H * sc, W * sc, H * sc); }
  fs.writeFileSync(file, F.toBuffer('image/png')); console.log('wrote', file);
}
