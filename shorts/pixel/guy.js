// The pixel guy as a posable side-view rig (faces left): tee, long jeans, sneakers.
// Parts are cel-shaded volumes (shorts/pixel/volume.js); the figure is shrunk to a sprite, snapped to a palette and outlined.
// A pose is a skeleton: hip, torso direction, shoulder/elbow/wrist and hip/knee/ankle for the near and far side, head angle, hand and foot modes.
const { createCanvas } = require('@napi-rs/canvas');
const V = require('./volume'); const { limb, curve, add, sub, mul, len, norm } = V;

const SW = 960; const SH = 960; const PX = 2; const W = SW / PX; const H = SH / PX; const G = 900;
const R = {
  skin: ['#fbd2ac', '#eaa678', '#c97c50', '#93502f', '#4a2416'],
  tee: ['#b1ae9f', '#929083', '#727065', '#535147', '#2c2b26'],
  jeans: ['#7896c8', '#5574a8', '#3d5a8a', '#2a416a', '#131f38'],
  hair: ['#4e3e35', '#2e241f', '#1b1513', '#0f0b0a', '#050404'],
  shoe: ['#ffffff', '#e3e6ea', '#b9c0c9', '#8a929e', '#4c525c'],
  sole: ['#efe8dc', '#cfc6b7', '#a69d8f', '#7d7569', '#4c463e'],
  lace: ['#e9ecef', '#adb5bd'], eye: ['#f4efe8', '#1b1412'], lip: ['#d08066', '#a85a44', '#7d3e2e'], sweat: ['#f2faff', '#b6dcf3'],
  mat: ['#423a37', '#332c2a', '#26201e'], belt: ['#5c3b25', '#3b2416', '#1e120a'], buckle: ['#d9c27a', '#9c8443'],
};
const OUT = '#170f0c';
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const PAL = [...Object.values(R).flat(), OUT].map(hex);
const darker = (ramp, k) => ramp.slice(k).concat(Array(k).fill(ramp[ramp.length - 1]));
const volume = (c, pts, ramp, o = {}) => V.volume(c, pts, ramp, { cel: true, lineW: 2.6, ...o, line: o.line === false ? null : ramp[ramp.length - 1] });
const line = (c, pts, col, w = 2) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach((p) => c.lineTo(...p)); c.stroke(); };
const dot = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const lerp = (a, b, k) => a + (b - a) * k;
const OPT = { bicep: 1 };

// ---- skeletons ----
const dir = (th) => [-Math.sin(th), Math.cos(th)]; // 0 = straight down, +pi/2 = forward (left), pi = up
const L = { thigh: 165, shin: 170, ua: 146, fa: 138, torso: 230 };
// build a standing-type skeleton from angles; the lower ankle (flat foot) is put on the floor
function build(o) {
  const hip = [o.x ?? 480, 0]; const tu = [-Math.sin(o.lean ?? 0), -Math.cos(o.lean ?? 0)]; // torso axis, up
  const T = (d, h) => add(hip, add(mul(tu, d), mul([-tu[1], tu[0]], h)));
  const sh = T(L.torso, -14);
  const arm = (a) => { const e = add(sh, mul(dir(a[0]), L.ua)); const w = add(e, mul(dir(a[1]), L.fa)); return { sh, elbow: e, wrist: w, hand: a[2] || 'open' }; };
  const leg = (a) => { const k = add(hip, mul(dir(a[0]), L.thigh)); const an = add(k, mul(dir(a[1]), L.shin)); return { hip, knee: k, ankle: an, foot: a[2] || 'flat', footRot: a[3] ?? 0 }; };
  const s = { hip, tu, T, head: { ang: o.head ?? 0 }, near: { arm: arm(o.armN), leg: leg(o.legN) }, far: { arm: arm(o.armF), leg: leg(o.legF) } };
  const low = Math.max(s.near.leg.ankle[1], s.far.leg.ankle[1]); const dy = G - 58 - low; // ankle 58 above the floor when the foot is flat
  const mv = (p) => [p[0], p[1] + dy]; s.hip = mv(hip); const hip2 = s.hip; s.T = (d, h) => add(hip2, add(mul(tu, d), mul([-tu[1], tu[0]], h)));
  for (const side of ['near', 'far']) { for (const k of ['sh', 'elbow', 'wrist']) s[side].arm[k] = mv(s[side].arm[k]); for (const k of ['hip', 'knee', 'ankle']) s[side].leg[k] = mv(s[side].leg[k]); }
  return s;
}
const POSES = {
  stand: () => build({ lean: 0.04, head: 0.05, armN: [0.08, 0.16], armF: [0.02, 0.1], legN: [0.03, -0.02], legF: [-0.05, -0.08] }),
  flex: (k = 1) => build({ lean: -0.04, head: -0.1, armN: [lerp(0.08, 1.62, k), lerp(0.16, 3.05, k), k > 0.5 ? 'fist' : 'open'], armF: [0.02, 0.1], legN: [0.06, 0.0], legF: [-0.08, -0.1] }),
  shock: (k = 1) => build({ lean: lerp(0.04, -0.12, k), head: lerp(0, -0.3, k), armN: [lerp(0.08, 0.5, k), lerp(0.16, 2.6, k), 'open'], armF: [lerp(0.02, 0.4, k), lerp(0.1, 2.4, k), 'open'], legN: [0.12, 0.02], legF: [-0.12, -0.14] }),
  slump: () => build({ lean: 0.38, head: 0.55, armN: [0.42, 0.36], armF: [0.36, 0.3], legN: [0.06, 0.0], legF: [-0.04, -0.06] }),
  reach: (k = 1) => build({ lean: 0.1, head: 0.1, armN: [lerp(0.08, 1.35, k), lerp(0.16, 1.55, k), 'open'], armF: [0.02, 0.12], legN: [0.12, 0.04], legF: [-0.1, -0.12] }),
  walk: (t) => { const p = Math.sin(t * 7); const q = Math.sin(t * 7 + Math.PI); const bend = (x) => Math.max(0, -x) * 0.7;
    return build({ lean: 0.08, head: 0.05, armN: [-p * 0.4, -p * 0.4 + 0.3], armF: [-q * 0.4, -q * 0.4 + 0.3], legN: [p * 0.42, p * 0.42 - bend(p) - 0.05], legF: [q * 0.42, q * 0.42 - bend(q) - 0.05] }); },
  // push-up: a straight body pivoting on the toes, hands flat under the shoulders
  pushup: (down = 0) => { const th = lerp(0.39, 0.12, down); const O = [826, G - 100]; const u = [-Math.cos(th), -Math.sin(th)]; const n = [Math.sin(th), -Math.cos(th)]; const B = (d, h) => add(O, add(mul(u, d), mul(n, h)));
    const tu0 = 0.39; const shUp = add(O, add(mul([-Math.cos(tu0), -Math.sin(tu0)], 560), mul([Math.sin(tu0), -Math.cos(tu0)], -14))); const wrist = [shUp[0] + 2, G - 16]; const sh = B(560, -14);
    const ik = (S) => { const v = sub(wrist, S); const dd = Math.min(L.ua + L.fa - 0.5, len(v)); const a = Math.atan2(v[1], v[0]); const b = Math.acos((L.ua ** 2 + dd * dd - L.fa ** 2) / (2 * L.ua * dd)); return add(S, [Math.cos(a - b) * L.ua, Math.sin(a - b) * L.ua]); };
    const hip = B(330, 0); const T = (d, h) => B(330 + d, h); const knee = B(170, 0); const ank = B(0, 0);
    return { hip, tu: u, T, push: true, head: { ang: -0.6 + th * 0.9 }, near: { arm: { sh, elbow: ik(sh), wrist, hand: 'floor' }, leg: { hip, knee, ankle: ank, foot: 'toes' } },
      far: { arm: { sh: add(sh, [28, -8]), elbow: add(ik(sh), [28, -8]), wrist: add(wrist, [30, 0]), hand: 'floor' }, leg: { hip: add(hip, [-16, -6]), knee: add(knee, [-16, -6]), ankle: add(ank, [-16, -6]), foot: 'toes' } } }; },
};

// ---- parts ----
function shoe(c, A, mode, k, rot0 = 0) {
  const ankL = [94, -58]; const toeL = [6, 0]; const v = sub(ankL, toeL); let T; let al;
  if (mode === 'toes') { const R0 = len(v); T = [A[0] - Math.sqrt(Math.max(0, R0 * R0 - (G - 1 - A[1]) ** 2)), G - 1]; const w = sub(A, T); al = Math.atan2(w[1], w[0]) - Math.atan2(v[1], v[0]); }
  else { al = rot0; const ca = Math.cos(al); const sa = Math.sin(al); T = sub(A, [v[0] * ca - v[1] * sa, v[0] * sa + v[1] * ca]); }
  const ca = Math.cos(al); const sa = Math.sin(al); const rot = ([x, y]) => [x * ca - y * sa, x * sa + y * ca];
  const S = (x, y) => add(T, rot([x - toeL[0], y - toeL[1]])); const SS = (arr) => arr.map(([x, y]) => S(x, y)); const sh = darker(R.shoe, k); const so = darker(R.sole, k);
  volume(c, SS([[4, -14], [10, -28], [24, -36], [46, -42], [64, -48], [80, -56], [92, -58], [102, -54], [114, -58], [122, -48], [124, -30], [122, -16], [60, -14]]), sh, { round: 16, grooves: [[S(30, -20), S(36, -34), 2, 3], [S(40, -18), S(46, -38), 2, 3]], bumps: [[...S(18, -24), 14, 10, 5]] });
  volume(c, SS([[4, -14], [10, -28], [24, -36], [34, -36], [32, -14]]), sh.slice(1), { round: 10, lineW: 1.5 });
  volume(c, SS([[100, -16], [102, -44], [114, -56], [122, -48], [124, -30], [122, -16]]), sh.slice(1), { round: 10, lineW: 1.5 });
  line(c, SS([[40, -20], [64, -30], [92, -40], [104, -34]]), sh[3], 3);
  for (let i = 0; i < 5; i++) { const x = 48 + i * 8; line(c, SS([[x, -40 - i * 3], [x + 6, -46 - i * 3]]), R.lace[i % 2], 2.4); }
  volume(c, SS([[0, -6], [2, -16], [60, -14], [124, -16], [128, -8], [124, 0], [10, 0]]), so, { round: 6, lineW: 1.6, grooves: [[S(8, -8), S(122, -9), 1.3, 3]] });
}
function leg(c, Lg, k) {
  const j = darker(R.jeans, k);
  shoe(c, Lg.ankle, Lg.foot, k, Lg.footRot);
  // straight-leg jeans: denim stacks over the shoe at the ankle, creases behind the knee
  const lo = limb(Lg.knee, Lg.ankle, [[0, 31, 33], [0.4, 28, 30], [0.8, 27, 29], [1, 31, 31]], 0.5, 0.25);
  volume(c, lo.pts, j, { round: 16, grooves: [[lo.F(0.86, 24), lo.F(0.96, -24), 2.5, 5], [lo.F(0.7, 20), lo.F(0.78, -18), 2.5, 4], [lo.F(0.1, -26), lo.F(0.3, -6), 3, 5], [lo.F(0.3, 22), lo.F(0.6, 18), 2, 2]] });
  const th = limb(Lg.hip, Lg.knee, [[0, 52, 54], [0.5, 44, 47], [1, 34, 36]]);
  volume(c, th.pts, j, { round: 24, bumps: [[...th.F(0.97, 18), 14, 12, 5]], grooves: [[th.F(0.85, -30), th.F(1.02, -10), 3, 6], [th.F(0.2, -10), th.F(0.75, -6), 2, 3], [th.F(0.92, 26), th.F(0.98, 6), 2.5, 4]] });
}
function hips(c, s) { const T = s.T; const j = R.jeans;
  volume(c, [T(66, -54), T(72, 0), T(66, 54), T(14, 62), T(-40, 58), T(-78, 46), T(-88, 0), T(-78, -48), T(-30, -58)], j, { round: 30, grooves: [[T(-10, 40), T(-60, 20), 3, 5], [T(20, -40), T(-30, -50), 3, 4], [T(50, 30), T(-20, 52), 2, 3]] });
  line(c, [T(40, -20), T(-30, -26)], j[3], 2); // front pocket seam
}
function tee(c, s) { const T = s.T; const t = R.tee; const rot = Math.atan2(s.tu[1], s.tu[0]) + Math.PI / 2;
  const pts = [T(58, 52), T(110, 48), T(170, 58), T(218, 70), T(260, 60), T(282, 32), T(282, -30), T(262, -70), T(218, -88), T(170, -82), T(130, -74), T(90, -70), T(54, -64), T(48, -6)];
  volume(c, pts, t, { round: 40, bumps: [[...T(210, -54), 46, 24, 10, rot], [...T(230, 44), 36, 20, 8, rot], [...T(140, -50), 40, 16, 5, rot]],
    grooves: [[T(206, -76), T(138, -72), 5, 9], [T(182, -64), T(122, -50), 4, 7], [T(230, -40), T(160, -26), 4, 5], [T(140, -66), T(90, -58), 4, 6], [T(270, 40), T(230, 56), 3, 4], [T(120, 40), T(80, 36), 3, 4], [T(66, 48), T(60, -60), 3, 6], [T(276, 30), T(242, 64), 2.5, 4]] });
  volume(c, [T(268, 34), T(292, 38), T(302, 0), T(292, -34), T(268, -32), T(278, 0)], t.slice(1), { round: 6, grooves: [[T(282, 34), T(286, -30), 1.5, 2]] });
}
function hand(c, A, k) { const sk = darker(R.skin, k); const Wr = A.wrist; const u = norm(sub(A.wrist, A.elbow));
  if (A.hand === 'floor') { const P = [[Wr[0] + 20, G - 2], [Wr[0] + 18, G - 22], [Wr[0] + 2, G - 30], [Wr[0] - 24, G - 26], [Wr[0] - 44, G - 17], [Wr[0] - 68, G - 11], [Wr[0] - 86, G - 7], [Wr[0] - 90, G - 1]];
    volume(c, P, sk, { round: 9, bumps: [[Wr[0] - 34, G - 14, 6, 5, 4], [Wr[0] + 4, G - 20, 14, 8, 3]], grooves: [[[Wr[0] - 46, G - 14], [Wr[0] - 86, G - 5], 1.3, 4], [[Wr[0] - 44, G - 8], [Wr[0] - 84, G - 2], 1.3, 3]] }); return; }
  if (A.hand === 'fist') { const c0 = add(Wr, mul(u, 18)); const n = [-u[1], u[0]]; const P = [add(c0, add(mul(u, -16), mul(n, 18))), add(c0, add(mul(u, 14), mul(n, 20))), add(c0, add(mul(u, 22), mul(n, 0))), add(c0, add(mul(u, 14), mul(n, -20))), add(c0, add(mul(u, -16), mul(n, -18)))];
    volume(c, P, sk, { round: 12, grooves: [[add(c0, add(mul(u, 8), mul(n, 16))), add(c0, add(mul(u, 8), mul(n, -16))), 1.5, 3], [add(c0, add(mul(u, 16), mul(n, 10))), add(c0, add(mul(u, 16), mul(n, -10))), 1.3, 2]] }); return; }
  const h = limb(Wr, add(Wr, mul(u, 62)), [[0, 17, 17], [0.4, 21, 19], [0.75, 17, 15], [1, 9, 9]]); volume(c, h.pts, sk, { round: 9, grooves: [[h.F(0.55, 12), h.F(0.98, 4), 1.2, 3], [h.F(0.55, -4), h.F(0.98, -4), 1.2, 3]] });
  volume(c, limb(h.F(0.15, 14), h.F(0.55, 26), [[0, 8, 8], [1, 6, 6]]).pts, sk, { round: 6 }); }
function arm(c, A, k, near) { const sk = darker(R.skin, k); const tt = darker(R.tee, k); const S = A.sh; const E = A.elbow; const Wr = A.wrist; const bg = near ? OPT.bicep : 1;
  hand(c, A, k);
  const fo = limb(E, Wr, [[0, 24, 25], [0.15, 31, 29], [0.35, 29, 25], [0.6, 22, 20], [0.85, 17, 17], [1, 17, 16]]);
  volume(c, fo.pts, sk, { round: 17, bumps: [[...fo.F(0.3, 14), 34, 11, 5, fo.rot], [...fo.F(0.34, -12), 34, 10, 3, fo.rot]], grooves: [[fo.F(0.55, 6), fo.F(0.95, 4), 2.2, 3]] });
  const ua = limb(S, E, [[0, 40, 42], [0.25, 36 * (1 + (bg - 1) * 0.8), 45], [0.55, 33 * (1 + (bg - 1) * 1.4), 41], [0.82, 27 * (1 + (bg - 1) * 0.8), 31], [1, 25, 28]]);
  volume(c, ua.pts, sk, { round: 22, bumps: [[...ua.F(0.55, 18 * bg), 34 * bg, 13 * bg, 9 * bg, ua.rot], [...ua.F(0.45, -22), 40, 14, 7, ua.rot]], grooves: [[ua.F(0.62, -10), ua.F(0.82, -20), 3, 5]] });
  const sl = limb(sub(S, mul(ua.u, 18)), ua.F(0.4, 0), [[0, 44, 46], [0.55, 43, 45], [1, 40, 44]]);
  volume(c, sl.pts, tt, { round: 13, grooves: [[sl.F(0.92, 40), sl.F(0.92, -44), 2.5, 5], [sl.F(0.4, 34), sl.F(0.75, 8), 3, 4], [sl.F(0.5, -38), sl.F(0.8, -16), 3, 4]] });
  return ua; }
function head(c, s, o = {}) {
  const hc = s.T(326, -6); const torsoAng = Math.atan2(s.tu[1], s.tu[0]) + Math.PI / 2; const ang = (s.push ? 0 : torsoAng) + s.head.ang; const sc = 0.9; const cs = Math.cos(ang) * sc; const sn = Math.sin(ang) * sc;
  const Hp = ([x, y]) => [hc[0] + x * cs - y * sn, hc[1] + x * sn + y * cs]; const HP = (arr) => arr.map(Hp); const sk = R.skin;
  volume(c, [s.T(260, 22), s.T(310, 26), Hp([24, 44]), Hp([-14, 60]), s.T(296, -34), s.T(260, -30)], sk, { round: 16 });
  volume(c, HP([[30, -70], [58, -40], [62, 0], [46, 32], [22, 56], [-12, 68], [-40, 68], [-50, 58], [-56, 48], [-54, 42], [-60, 36], [-58, 30], [-72, 18], [-64, 2], [-58, -14], [-56, -36], [-30, -66]]), sk,
    { round: 30, bumps: [[...Hp([-46, -20]), 14, 6, 5, ang], [...Hp([-30, 12]), 14, 10, 5], [...Hp([-62, 10]), 7, 12, 8, ang], [...Hp([-44, 60]), 10, 8, 5]], grooves: [[Hp([-40, 30]), Hp([-26, 46]), 2.5, 4], [Hp([-12, 62]), Hp([30, 34]), 3, 4]] });
  volume(c, HP([[10, -12], [26, -18], [34, 2], [28, 22], [14, 20], [14, 4]]), sk, { round: 7, grooves: [[Hp([22, -8]), Hp([22, 14]), 2.5, 4]], shift: 0.6 });
  c.save(); c.translate(...hc); c.rotate(ang); c.scale(sc, sc); const ex = o.expr || 'strain';
  if (ex === 'sleep') line(c, [[-52, -9], [-41, -6], [-30, -9]], R.eye[1], 2.5); else { curve(c, [[-52, -10], [-41, -16], [-30, -12], [-40, -5]]); c.fillStyle = R.eye[0]; c.fill(); dot(c, [ex === 'shock' ? -42 : -46, -10], ex === 'shock' ? 2.6 : 4.2, R.eye[1]); }
  line(c, [[-54, -12], [-41, -19], [-28, -14]], R.hair[4], 2.5);
  const by = ex === 'shock' ? -8 : ex === 'sad' ? 4 : 0; curve(c, [[-62, -24 + by], [-44, -33 + by], [-20, -31 + (ex === 'sad' ? -6 : by)], [-18, -25 + (ex === 'sad' ? -6 : by)], [-44, -25 + by]]); c.fillStyle = R.hair[3]; c.fill();
  dot(c, [-60, 25], 2.4, sk[3]);
  if (ex === 'shock') { curve(c, [[-60, 32], [-50, 30], [-46, 40], [-52, 48], [-58, 46]]); c.fillStyle = '#3a1410'; c.fill(); }
  else if (ex === 'sad') line(c, [[-60, 40], [-52, 36], [-46, 38]], R.lip[2], 2.5);
  else if (ex === 'smile') line(c, [[-60, 34], [-52, 38], [-44, 34]], R.lip[2], 2.5);
  else { curve(c, [[-60, 34], [-52, 32], [-46, 35], [-52, 39], [-58, 38]]); c.fillStyle = R.eye[0]; c.fill(); line(c, [[-60, 34], [-46, 35]], R.lip[2], 1.6); line(c, [[-59, 39], [-47, 37]], R.lip[1], 2.5); }
  if (o.sweat !== false) [[-12, -40, 3.5, 6], [4, 22, 3, 5], [-26, 6, 2.2, 3.6]].forEach(([x, y, rx, ry]) => { c.fillStyle = R.sweat[1]; c.beginPath(); c.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2); c.fill(); dot(c, [x - rx * 0.3, y - ry * 0.4], rx * 0.45, R.sweat[0]); });
  c.restore();
  const grooves = []; const jit = [0, 3, -2, 4, -1, 2, -3]; for (let i = 0; i < 7; i++) { const y0 = -92 + i * 8 + jit[i]; const a0 = [-62 + i * 3, y0 + 10]; const a1 = [-30 + i * 4, y0 - 4 + jit[(i + 2) % 7]]; const a2 = [14 + i * 5, y0 + 2 + i * 2]; const a3 = [54 + i * 2, y0 + 26 + i * 4]; grooves.push([Hp(a0), Hp(a1), 1.8 + (i % 2) * 0.8, 4], [Hp(a1), Hp(a2), 1.8, 4], [Hp(a2), Hp(a3), 1.8, 3]); }
  if (!o.bald) volume(c, HP([[-52, -40], [-66, -54], [-66, -72], [-54, -88], [-30, -96], [0, -94], [30, -88], [54, -72], [66, -48], [68, -20], [62, 4], [52, 12], [46, -2], [36, -22], [20, -32], [2, -30], [-12, -38], [-30, -40], [-42, -46]]), R.hair, { round: 18, bumps: [[...Hp([-44, -80]), 22, 14, 8], [...Hp([16, -72]), 30, 16, 5]], grooves });
  return { hc, ang };
}

let LAST = {};
function drawSource(c, s, o = {}) {
  if (o.mat) { c.fillStyle = R.mat[1]; c.beginPath(); c.moveTo(110, G + 2); c.lineTo(910, G + 2); c.lineTo(940, G + 26); c.lineTo(80, G + 26); c.fill(); c.fillStyle = R.mat[0]; c.fillRect(110, G - 1, 800, 4); }
  arm(c, s.far.arm, 1, false); leg(c, s.far.leg, 1); leg(c, s.near.leg, 0); hips(c, s); tee(c, s); const hd = head(c, s, o); const ua = arm(c, s.near.arm, 0, true);
  LAST = { bicep: ua.F(0.6, 2 + 10 * OPT.bicep), head: hd.hc, ang: hd.ang, hand: s.near.arm.wrist, knee: s.near.leg.knee, kneeF: s.far.leg.knee, hip: s.hip, ankle: s.near.leg.ankle };
}
function sprite(s, o = {}) {
  const src = createCanvas(SW, SH); drawSource(src.getContext('2d'), s, o);
  const small = createCanvas(W, H); const g = small.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, W, H);
  const img = g.getImageData(0, 0, W, H); const d = img.data; const solid = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) { const a = d[i * 4 + 3]; if (a < 120) { d[i * 4 + 3] = 0; continue; } solid[i] = 1; const r = d[i * 4] * 255 / a; const gg = d[i * 4 + 1] * 255 / a; const b = d[i * 4 + 2] * 255 / a;
    let best = 0; let bd = 1e9; PAL.forEach((q, j) => { const e = (q[0] - r) ** 2 * 0.3 + (q[1] - gg) ** 2 * 0.59 + (q[2] - b) ** 2 * 0.11; if (e < bd) { bd = e; best = j; } });
    d[i * 4] = PAL[best][0]; d[i * 4 + 1] = PAL[best][1]; d[i * 4 + 2] = PAL[best][2]; d[i * 4 + 3] = 255; }
  const ol = hex(OUT); const out = new Uint8ClampedArray(d);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (solid[i]) continue; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([u, v]) => { const xx = x + u; const yy = y + v; return xx >= 0 && yy >= 0 && xx < W && yy < H && solid[yy * W + xx]; })) { out[i * 4] = ol[0]; out[i * 4 + 1] = ol[1]; out[i * 4 + 2] = ol[2]; out[i * 4 + 3] = 255; } }
  img.data.set(out); g.putImageData(img, 0, 0); return { canvas: small, pts: { ...LAST } };
}

module.exports = { POSES, sprite, OPT, W, H, PX, G };
