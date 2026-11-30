// ONE HOLD AT A TIME. Kai climbs a wall: one hand, then a foot, then the other hand, never all at once. The camera rises with him to the top.
const K = require('../engine/kit'); const M = require('../engine/motion');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const S = 0.9; const BASE = 1500; const TOP = 520; const STEP = 120; const MOVES = 7; const MT = 0.6; const T0 = 0.4; const DONE = T0 + MOVES * MT;
const COLS = ['#e03131', '#1c7ed6', '#f59f00', '#2f9e44', '#9c36b5'];
// holds alternate left/right as he climbs
const handAt = (i, sd) => [540 + sd * (80 + (i % 2) * 20), BASE - 400 - i * STEP + (sd > 0 ? STEP / 2 : 0)];
const footAt = (i, sd) => [540 + sd * 50, BASE - 20 - i * STEP + (sd > 0 ? STEP / 2 : 0)];
module.exports = makeShort(CUT, (t) => {
  dark(900); const m = Math.min(MOVES, Math.max(0, (t - T0) / MT)); const done = t > DONE + 0.2;
  // each move: the hand reaches first, then the body rises, then the foot follows
  const lvl = (sd) => { const off = sd > 0 ? 0 : 0.5; const k = m - off; return Math.max(0, Math.floor(k / 1)) + M.smooth((k % 1) * 2); };
  const hL = lvl(-1); const hR = lvl(1); const interp = (f, i) => { const a = f(Math.floor(i), 1); const b = f(Math.floor(i) + 1, 1); return a; };
  const hp = (sd, v) => { const i = Math.floor(v); const k = v - i; const a = handAt(i, sd); const b = handAt(i + 1, sd); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * 30]; };
  const fp = (sd, v) => { const vv = Math.max(0, v - 0.4); const i = Math.floor(vv); const k = vv - i; const a = footAt(i, sd); const b = footAt(i + 1, sd); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * 20]; };
  const handL = hp(-1, hL); const handR = hp(1, hR); const footL = fp(-1, hL); const footR = fp(1, hR); const hipY = (footL[1] + footR[1]) / 2 - 135 * S;
  camera({ x: 540, y: lerp(1450, 700, M.smooth(prog(t, 0, DONE + 0.4))), z: lerp(1.05, 0.85, M.smooth(prog(t, DONE - 0.5, DONE + 0.6))), t }, () => {
    card(240, TOP - 40, 600, BASE - TOP + 60, '#2b2f3a', 10); K.card(-300, BASE + 20, 1700, 900, '#141823', 0); line([[-300, BASE + 20], [1400, BASE + 20]], 'rgba(255,255,255,0.18)', 4); for (let i = 0; i < 14; i++) for (const sd of [-1, 1]) { const [x, y] = handAt(i, sd); if (y > TOP) circle(x, y, 13, COLS[(i * 2 + (sd > 0)) % 5]); const [fx, fy] = footAt(i, sd); if (fy > TOP && fy < BASE) circle(fx, fy, 11, COLS[(i * 3 + (sd > 0)) % 5]); }
    card(200, TOP - 60, 680, 30, '#495057', 8); K.alpha(prog(t, 2.6, 3.2), () => label('THE TOP', 540, TOP + 30, 30, GOLD, { spacing: 4, glow: GOLD }));
    if (done) { spot(540, TOP - 250, 300, 'rgba(57,255,20,0.25)'); M.celebrate('kai2', 540, TOP - 60, S, t, DONE + 0.2); confetti(t, DONE + 0.2, 540, TOP - 700, 400); }
    else M.figure({ spec: t > DONE - 1 ? 'kai2' : 'kai', hip: [540 + (hR - hL) * 12, Math.min(hipY, BASE - 140 * S)], ground: Math.max(footL[1], footR[1]), s: S, footL, footR, handL, handR, elbow: 1, lean: 0, expr: 'determined', look: 0 });
  });
  title(done ? 'ONE HOLD AT A TIME.' : 'DON\'T LOOK AT THE TOP.', done ? GREEN : '#ffffff', 300, done ? 70 : 62, done ? GREEN : undefined);
});
