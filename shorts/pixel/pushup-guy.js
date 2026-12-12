// Pixel-art push-up guy, drawn in code (v3: volume shading per part, anatomy bumps, cloth folds).
// Each part gets a height map -> normals -> light, banded onto its colour ramp; then the whole figure is shrunk,
// snapped to the palette and outlined.
// node shorts/pixel/pushup-guy.js [down 0..1] [out.png] [--zoom x,y,w,h]   (zoom is in sprite pixels)
const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs'); const path = require('path');
const V = require('./volume'); const { limb, curve, add, sub, mul, len, norm } = V;
const volume = (c, pts, ramp, o = {}) => V.volume(c, pts, ramp, { cel: true, line: ramp[ramp.length - 1], lineW: 2.6, ...o, line: o.line === false ? null : ramp[ramp.length - 1] });

const SW = 960; const SH = 540; const PX = 2; const W = SW / PX; const H = SH / PX;
const G = 500;

const R = { // cel ramps: highlight, base, shade, deep, line
  skin: ['#fbd2ac', '#eaa678', '#c97c50', '#93502f', '#4a2416'],
  tee: ['#b1ae9f', '#929083', '#727065', '#535147', '#2c2b26'],
  shorts: ['#4a4a52', '#35353c', '#26262b', '#18181c', '#0d0d10'],
  hair: ['#4e3e35', '#2e241f', '#1b1513', '#0f0b0a', '#050404'],
  shoe: ['#ffffff', '#e3e6ea', '#b9c0c9', '#8a929e', '#4c525c'],
  sole: ['#efe8dc', '#cfc6b7', '#a69d8f', '#7d7569', '#4c463e'],
  sock: ['#ffffff', '#e2e2e2', '#bdbdbd', '#9a9a9a', '#5a5a5a'],
  lace: ['#e9ecef', '#adb5bd'],
  eye: ['#f4efe8', '#1b1412'],
  lip: ['#d08066', '#a85a44', '#7d3e2e'],
  mat: ['#423a37', '#332c2a', '#26201e'],
  sweat: ['#f2faff', '#b6dcf3'],
};
const OUT = '#170f0c';
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const PAL = [...Object.values(R).flat(), OUT].map(hex);
const darker = (ramp, k) => ramp.slice(k).concat(Array(k).fill(ramp[ramp.length - 1]));
const line = (c, pts, col, w = 2) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach((p) => c.lineTo(...p)); c.stroke(); };
const dot = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const lerp = (a, b, k) => a + (b - a) * k;

// ---- pose ----
const O = [826, G - 100]; // ankle; the straight body pivots here
function pose(down) {
  const th = lerp(0.39, 0.12, down); const u = [-Math.cos(th), -Math.sin(th)]; const n = [Math.sin(th), -Math.cos(th)];
  const B = (d, h) => add(O, add(mul(u, d), mul(n, h)));
  const tu = 0.39; const shUp = add(O, add(mul([-Math.cos(tu), -Math.sin(tu)], 560), mul([Math.sin(tu), -Math.cos(tu)], -14)));
  const wrist = [shUp[0] + 2, G - 16]; const sh = B(560, -14);
  const L1 = 146; const L2 = 138; const v = sub(wrist, sh); const dd = Math.min(L1 + L2 - 0.5, len(v)); const a = Math.atan2(v[1], v[0]); const b = Math.acos((L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd));
  const elbow = add(sh, [Math.cos(a - b) * L1, Math.sin(a - b) * L1]);
  return { th, B, sh, elbow, wrist, down };
}

// ---- shoe: designed as a normal side-view sneaker (toe left, heel right, sole at y = 0), then rotated onto the toes ----
function shoe(c, P, k) {
  const A = P.B(0, 0); const ankL = [94, -58]; const toeL = [6, 0]; const v = sub(ankL, toeL); const R0 = len(v);
  const T = [A[0] - Math.sqrt(Math.max(0, R0 * R0 - (G - 1 - A[1]) ** 2)), G - 1]; const w = sub(A, T); const al = Math.atan2(w[1], w[0]) - Math.atan2(v[1], v[0]);
  const ca = Math.cos(al); const sa = Math.sin(al); const rot = ([x, y]) => [x * ca - y * sa, x * sa + y * ca];
  const S = (x, y) => add(T, rot([x - toeL[0], y - toeL[1]])); const SS = (arr) => arr.map(([x, y]) => S(x, y));
  const sh = darker(R.shoe, k); const so = darker(R.sole, k);
  volume(c, SS([[86, -54], [88, -76], [106, -78], [108, -56]]), darker(R.sock, k), { round: 7 }); // sock
  // upper
  volume(c, SS([[4, -14], [10, -28], [24, -36], [46, -42], [64, -48], [80, -56], [92, -58], [102, -54], [114, -58], [122, -48], [124, -30], [122, -16], [60, -14]]), sh,
    { round: 16, line: sh[6], lineW: 1.8, grooves: [[S(30, -20), S(36, -34), 2, 3], [S(40, -18), S(46, -38), 2, 3]], bumps: [[...S(18, -24), 14, 10, 5]] });
  // toe cap and heel counter overlays, side stripe
  volume(c, SS([[4, -14], [10, -28], [24, -36], [34, -36], [32, -14]]), sh.slice(1), { round: 10, line: sh[6], lineW: 1.5 });
  volume(c, SS([[100, -16], [102, -44], [114, -56], [122, -48], [124, -30], [122, -16]]), sh.slice(1), { round: 10, line: sh[6], lineW: 1.5 });
  line(c, SS([[40, -20], [64, -30], [92, -40], [104, -34]]), sh[5], 3); line(c, SS([[44, -16], [96, -20]]), sh[4], 1.5);
  // laces along the vamp, tongue, collar opening, heel tab
  for (let i = 0; i < 5; i++) { const x = 48 + i * 8; line(c, SS([[x, -40 - i * 3], [x + 6, -46 - i * 3]]), R.lace[i % 2], 2.4); }
  volume(c, SS([[80, -56], [84, -68], [94, -66], [92, -56]]), sh, { round: 5, line: sh[6], lineW: 1.4 });
  line(c, SS([[94, -57], [108, -55]]), sh[6], 3);
  // midsole and outsole
  volume(c, SS([[0, -6], [2, -16], [60, -14], [124, -16], [128, -8], [124, 0], [10, 0]]), so, { round: 6, line: so[3], lineW: 1.6, grooves: [[S(8, -8), S(122, -9), 1.3, 3]] });
  line(c, SS([[6, 1], [124, 1]]), so[3], 3);
}

// ---- legs ----
function leg(c, P, far) {
  const k = far ? 2 : 0; const sk = darker(R.skin, k); const off = far ? [-16, -6] : [0, 0]; const B = (d, h) => add(P.B(d, h), off); const PP = { B };
  const ank = B(0, 0); const knee = B(170, 0); const hip = B(330, 2);
  if (far) shoe(c, PP, 3);
  const lo = limb(knee, ank, [[0, 24, 27], [0.12, 25, 33], [0.3, 24, 40], [0.5, 21, 32], [0.72, 17, 21], [0.9, 15, 15], [1, 16, 15]]);
  volume(c, lo.pts, sk, { round: 18, bumps: [[...lo.F(0.32, -26), 34, 12, 7, lo.rot], [...lo.F(0.26, -14), 24, 9, 4, lo.rot], [...lo.F(0.96, 2), 8, 8, 5], [...lo.F(0.4, 16), 40, 6, 3, lo.rot]],
    grooves: [[lo.F(0.55, -14), lo.F(0.88, -10), 3, 4], [lo.F(0.05, 10), lo.F(0.4, 14), 2.5, 2]] });
  const th = limb(hip, knee, [[0, 46, 48], [0.45, 41, 44], [0.8, 32, 33], [1, 27, 29]]);
  volume(c, th.pts, sk, { round: 24, bumps: [[...th.F(0.97, 20), 13, 11, 8], [...th.F(0.75, 22), 26, 12, 6, th.rot], [...th.F(0.75, -20), 26, 12, 5, th.rot]], grooves: [[th.F(0.92, -24), th.F(1.04, -20), 3, 4]] });
  if (!far) shoe(c, PP, 0);
}

function shorts(c, P) {
  const B = P.B; const pts = [B(240, -38), B(234, -4), B(244, 40), B(300, 54), B(366, 58), B(404, 52), B(410, -6), B(398, -52), B(330, -56), B(272, -50)];
  volume(c, pts, R.shorts, { round: 26, grooves: [[B(318, -20), B(282, -46), 4, 6], [B(340, 22), B(296, 44), 4, 6], [B(380, 6), B(346, -30), 3, 4], [B(270, 34), B(262, -30), 3, 3], [B(250, 36), B(246, -34), 2.5, 5]] });
}

// ---- the tee ----
function tee(c, P) {
  const B = P.B; const t = R.tee;
  const pts = [B(388, 52), B(440, 48), B(500, 58), B(548, 70), B(590, 60), B(612, 32), B(612, -30), B(592, -70), B(548, -88), B(500, -82), B(460, -74), B(420, -70), B(384, -64), B(378, -6)];
  volume(c, pts, t, { round: 40, bumps: [[...B(540, -54), 46, 24, 10, -P.th], [...B(560, 44), 36, 20, 8, -P.th], [...B(470, -50), 40, 16, 5, -P.th]],
    grooves: [
      [B(536, -76), B(468, -72), 5, 9], [B(512, -64), B(452, -50), 4, 7], [B(560, -40), B(490, -26), 4, 5], [B(470, -66), B(420, -58), 4, 6],
      [B(600, 40), B(560, 56), 3, 4], [B(450, 40), B(410, 36), 3, 4], [B(396, 48), B(390, -60), 3, 6],
      [B(606, 30), B(572, 64), 2.5, 4]] });
  volume(c, [B(598, 34), B(622, 38), B(632, 0), B(622, -34), B(598, -32), B(608, 0)], t.slice(1), { round: 6, grooves: [[B(612, 34), B(616, -30), 1.5, 2]] });
}

// ---- arms ----
function arm(c, P, far) {
  const k = far ? 2 : 0; const sk = darker(R.skin, k); const tt = darker(R.tee, k); const off = far ? [28, -8] : [0, 0];
  const S = add(P.sh, off); const E = add(P.elbow, off); const Wr = add(P.wrist, far ? [30, 0] : [0, 0]);
  const hand = [[Wr[0] + 20, G - 2], [Wr[0] + 18, G - 22], [Wr[0] + 2, G - 30], [Wr[0] - 24, G - 26], [Wr[0] - 44, G - 17], [Wr[0] - 68, G - 11], [Wr[0] - 86, G - 7], [Wr[0] - 90, G - 1]];
  volume(c, hand, sk, { round: 9, bumps: [[Wr[0] - 34, G - 14, 6, 5, 4], [Wr[0] - 44, G - 11, 5, 4, 3], [Wr[0] + 4, G - 20, 14, 8, 3]], grooves: [[[Wr[0] - 46, G - 14], [Wr[0] - 86, G - 5], 1.3, 4], [[Wr[0] - 44, G - 8], [Wr[0] - 84, G - 2], 1.3, 3], [[Wr[0] - 60, G - 11], [Wr[0] - 64, G - 7], 1.2, 3], [[Wr[0] - 72, G - 9], [Wr[0] - 75, G - 5], 1.2, 3]], line: sk[7], lineW: 1.6 });
  if (!far) volume(c, [[Wr[0] - 6, G - 6], [Wr[0] - 4, G - 18], [Wr[0] - 22, G - 16], [Wr[0] - 40, G - 6], [Wr[0] - 38, G - 1], [Wr[0] - 10, G - 1]], sk, { round: 6, shift: -0.3 });
  const fo = limb(E, Wr, [[0, 24, 25], [0.15, 31, 29], [0.35, 29, 25], [0.6, 22, 20], [0.85, 17, 17], [1, 17, 16]]);
  volume(c, fo.pts, sk, { round: 17, bumps: [[...fo.F(0.3, 14), 34, 11, 5, fo.rot], [...fo.F(0.34, -12), 34, 10, 3, fo.rot], [...fo.F(0.98, -12), 6, 6, 3]], grooves: [[fo.F(0.55, 6), fo.F(0.95, 4), 2.2, 3], [fo.F(0.3, 2), fo.F(0.6, 4), 2, 2]] });
  const bg = far ? 1 : OPT.bicep; const ua = limb(S, E, [[0, 40, 42], [0.25, 36 * (1 + (bg - 1) * 0.8), 45], [0.55, 33 * (1 + (bg - 1) * 1.4), 41], [0.82, 27 * (1 + (bg - 1) * 0.8), 31], [1, 25, 28]]);
  volume(c, ua.pts, sk, { round: 22, bumps: [[...ua.F(0.55, 18 * bg), 34 * bg, 13 * bg, 9 * bg, ua.rot], [...ua.F(0.45, -22), 40, 14, 7, ua.rot]], grooves: [[ua.F(0.62, -10), ua.F(0.82, -20), 3, 5], [ua.F(0.8, 2), ua.F(0.95, 4), 2, 3]] });
  const sl = limb(sub(S, mul(ua.u, 20 - 14 * P.down)), ua.F(0.42 - 0.2 * P.down, 0), [[0, 44, 46], [0.55, 43, 45], [1, 40, 44]]);
  volume(c, sl.pts, tt, { round: 13, grooves: [[sl.F(0.92, 40), sl.F(0.92, -44), 2.5, 5], [sl.F(0.4, 34), sl.F(0.75, 8), 3, 4], [sl.F(0.5, -38), sl.F(0.8, -16), 3, 4]], line: tt[7], lineW: 2 });
}

// ---- head (built facing left, tilted to look at the floor) ----
function head(c, P) {
  const hc = P.B(656, -6); const ang = -0.6 + P.th * 0.9; const sc = 0.9; const cs = Math.cos(ang) * sc; const sn = Math.sin(ang) * sc;
  const Hp = ([x, y]) => [hc[0] + x * cs - y * sn, hc[1] + x * sn + y * cs]; const HP = (arr) => arr.map(Hp); const sk = R.skin;
  volume(c, [P.B(590, 22), P.B(640, 26), Hp([24, 44]), Hp([-14, 60]), P.B(626, -34), P.B(590, -30)], sk, { round: 16, bumps: [[...P.B(626, -4), 20, 8, 4, 0.9]] });
  const face = [[30, -70], [58, -40], [62, 0], [46, 32], [22, 56], [-12, 68], [-40, 68], [-50, 58], [-56, 48], [-54, 42], [-60, 36], [-58, 30], [-72, 18], [-64, 2], [-58, -14], [-56, -36], [-30, -66]];
  volume(c, HP(face), sk, { round: 30, bumps: [[...Hp([-46, -20]), 14, 6, 5, ang], [...Hp([-30, 12]), 14, 10, 5], [...Hp([-62, 10]), 7, 12, 8, ang], [...Hp([-54, 38]), 6, 7, 4], [...Hp([-44, 60]), 10, 8, 5]],
    grooves: [[Hp([-40, 30]), Hp([-26, 46]), 2.5, 4], [Hp([-12, 62]), Hp([30, 34]), 3, 4], [Hp([-52, -4]), Hp([-50, 8]), 3, 4]] });
  volume(c, HP([[10, -12], [26, -18], [34, 2], [28, 22], [14, 20], [14, 4]]), sk, { round: 7, grooves: [[Hp([22, -8]), Hp([22, 14]), 2.5, 4]], shift: 0.6 });
  c.save(); c.translate(...hc); c.rotate(ang); c.scale(sc, sc);
  curve(c, [[-52, -10], [-41, -16], [-30, -12], [-40, -5]]); c.fillStyle = R.eye[0]; c.fill(); dot(c, [-46, -10], 4.2, R.eye[1]); dot(c, [-47.5, -11.5], 1.2, '#ffffff');
  line(c, [[-54, -12], [-41, -19], [-28, -14]], R.hair[4], 2.5); line(c, [[-50, -3], [-38, -4]], sk[5], 1.6);
  curve(c, [[-62, -24], [-44, -33], [-20, -31], [-18, -25], [-44, -25]]); c.fillStyle = R.hair[3]; c.fill(); line(c, [[-58, -26], [-30, -30]], R.hair[1], 1.5);
  dot(c, [-60, 25], 2.4, sk[7]); line(c, [[-66, 20], [-58, 28]], sk[6], 1.6);
  curve(c, [[-60, 34], [-52, 32], [-46, 35], [-52, 39], [-58, 38]]); c.fillStyle = R.eye[0]; c.fill(); line(c, [[-60, 34], [-46, 35]], R.lip[2], 1.6); line(c, [[-59, 39], [-47, 37]], R.lip[1], 2.5); line(c, [[-53, 32], [-53, 38]], '#cfc8bd', 1);
  [[-12, -40, 3.5, 6], [4, 22, 3, 5], [-26, 6, 2.2, 3.6], [-4, -6, 2, 3]].forEach(([x, y, rx, ry]) => { c.fillStyle = R.sweat[1]; c.beginPath(); c.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2); c.fill(); dot(c, [x - rx * 0.3, y - ry * 0.4], rx * 0.45, R.sweat[0]); });
  c.restore();
  const hair = [[-52, -40], [-66, -54], [-66, -72], [-54, -88], [-30, -96], [0, -94], [30, -88], [54, -72], [66, -48], [68, -20], [62, 4], [52, 12], [46, -2], [36, -22], [20, -32], [2, -30], [-12, -38], [-30, -40], [-42, -46]];
  const grooves = []; const jit = [0, 3, -2, 4, -1, 2, -3]; for (let i = 0; i < 7; i++) { const y0 = -92 + i * 8 + jit[i]; const a0 = [-62 + i * 3, y0 + 10]; const a1 = [-30 + i * 4, y0 - 4 + jit[(i + 2) % 7]]; const a2 = [14 + i * 5, y0 + 2 + i * 2]; const a3 = [54 + i * 2, y0 + 26 + i * 4]; grooves.push([Hp(a0), Hp(a1), 1.8 + (i % 2) * 0.8, 4], [Hp(a1), Hp(a2), 1.8 + (i % 3) * 0.5, 4], [Hp(a2), Hp(a3), 1.8, 3]); }
  volume(c, HP(hair), R.hair, { round: 18, bumps: [[...Hp([-44, -80]), 22, 14, 8], [...Hp([16, -72]), 30, 16, 5]], grooves, line: R.hair[5], lineW: 2 });
  c.save(); curve(c, HP([[30, -22], [54, -8], [52, 12], [38, 6], [24, -12]])); c.fillStyle = sk[5]; c.globalAlpha = 0.45; c.fill(); c.restore();
}

function drawSource(c, down) {
  const P = pose(down);
  c.fillStyle = R.mat[1]; c.beginPath(); c.moveTo(110, G + 2); c.lineTo(910, G + 2); c.lineTo(940, G + 26); c.lineTo(80, G + 26); c.fill(); c.fillStyle = R.mat[0]; c.fillRect(110, G - 1, 800, 4); c.fillStyle = R.mat[2]; c.fillRect(80, G + 22, 860, 4);
  arm(c, P, true); leg(c, P, true); leg(c, P, false); shorts(c, P); tee(c, P); head(c, P); arm(c, P, false);
}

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

const OPT = { bicep: 1 };
// where the near bicep and the head are, in source pixels (sprite pixels = source / PX)
function points(down) { const P = pose(down); const ua = limb(P.sh, P.elbow, [[0, 1, 1], [1, 1, 1]]); return { bicep: ua.F(0.6, 2 + 10 * OPT.bicep), armRot: ua.rot, head: P.B(656, -6), sh: P.sh, elbow: P.elbow }; }
module.exports = { sprite, W, H, PX, OPT, points };

if (require.main === module) {
  const down = Number(process.argv[2] ?? 0.1); const file = process.argv[3] || path.join(__dirname, '..', 'out', 'pixel-pushup-test.png'); const zi = process.argv.indexOf('--zoom'); const zoom = zi > 0 ? process.argv[zi + 1].split(',').map(Number) : null;
  const F = createCanvas(1080, 1920); const c = F.getContext('2d');
  const bg = createCanvas(270, 480); const b = bg.getContext('2d'); const wall = b.createLinearGradient(0, 0, 0, 480); wall.addColorStop(0, '#241a17'); wall.addColorStop(1, '#3a2b25'); b.fillStyle = wall; b.fillRect(0, 0, 270, 480);
  b.fillStyle = '#1f1714'; b.fillRect(0, 292, 270, 8); b.fillStyle = '#2d221e'; b.fillRect(0, 300, 270, 180); for (let i = 0; i < 50; i++) { b.fillStyle = 'rgba(255,240,220,0.07)'; b.fillRect((i * 53) % 270, (i * 97) % 280, 1, 1); }
  c.imageSmoothingEnabled = false; c.drawImage(bg, 0, 0, 1080, 1920);
  const spr = sprite(down);
  if (zoom) { const [x, y, w, h] = zoom; const k = Math.min(1080 / w, 1920 / h); c.drawImage(spr, x, y, w, h, (1080 - w * k) / 2, (1920 - h * k) / 2, w * k, h * k); }
  else { const sc = 2.2; c.drawImage(spr, (1080 - W * sc) / 2, 1380 - H * sc, W * sc, H * sc); }
  fs.writeFileSync(file, F.toBuffer('image/png')); console.log('wrote', file);
}
