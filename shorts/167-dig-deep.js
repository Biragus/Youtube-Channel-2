// SAME GOLD. TWO DIGGERS. Top: he digs a hole, gives up, starts another, and another; the gold was just under his first one.
// Bottom: Kai digs one hole, deeper and deeper, until the shovel hits the chest.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 21; const S = 0.66; const FOUND = 14.2;
const BEATS = [[0, 'DAY 1'], [4.3, 'DAY 4'], [9.4, 'DAY 9'], [12.5, 'DAY 15'], [FOUND, 'DAY 20']];
const TOP = [{ x: 280, a: 0.4, b: 4.3, d: 150 }, { x: 530, a: 5.6, b: 9.4, d: 170 }, { x: 780, a: 10.7, b: 14.0, d: 120 }];
const KAI = { x: 440, a: 0.4, b: FOUND, d: 330 };
const depthOf = (h, t) => h.d * M.smooth(prog(t, h.a, h.b)) ** 0.9;
function hole(x, S0, d) { if (d < 2) return; D.grad(x - 60, S0, 200, d, '#120d0a', '#070504', 6); line([[x - 60, S0], [x - 60, S0 + d]], '#5c4433', 5); line([[x + 140, S0], [x + 140, S0 + d]], '#5c4433', 5); }
function mound(x, S0, d) { if (d < 4) return; const h = Math.sqrt(d) * 5.5; const c = K.ctx(); c.fillStyle = '#6b4a2f'; c.beginPath(); c.moveTo(x - 110 - h, S0); c.quadraticCurveTo(x - 110, S0 - h * 2, x - 110 + h, S0); c.closePath(); c.fill(); for (let i = 0; i < 6; i++) circle(x - 110 + (i - 3) * h / 3, S0 - h * 0.6 + (i % 2) * 6, 4, '#4a3020'); }
// a digger inside his hole, or climbing out and walking to the next spot
function digger(spec, holes, t, S0, after) {
  for (let i = 0; i < holes.length; i++) { const h = holes[i]; const next = holes[i + 1];
    if (t < h.b || !next) { if (t >= h.b && after) return after(h, depthOf(h, h.b));
      const d = depthOf(h, t); return A.chop(spec, h.x, S0 + d, S, t, { tool: 'shovel', period: 0.7, t0: h.a, low: 66, len: 150, expr: t - h.a > 2.5 ? 'tired' : 'determined' }); }
    if (t < next.a) { const d = h.d; const k = t - h.b; // climb out (0.5 s), then walk to the next spot
      if (k < 0.5) return M.figure({ spec, ...M.jump(t, h.b, 0.5, h.x, S0 + d, h.x + 70, S0, S, 50, {}), profile: true, expr: 'tired' });
      const from = h.x + 70; const to = next.x; const u = M.smooth(prog(t, h.b + 0.5, next.a)); const x = lerp(from, to, u);
      return M.figure({ spec, ...M.gait(from, x - from, S0, S, 'walk', { profile: true }), expr: 'sad' }); } }
}
module.exports = U.make({ cut: CUT, zoom: 1, head: ['SAME GOLD.', 'TWO DIGGERS.', GOLD], beats: BEATS, lessonAt: 17.6, lesson: ['HE DUG THREE HOLES.', 'KAI DUG ONE. DEEP.', GOLD],
  draw: (y0, t, fy) => {
    const S0 = y0 ? fy - 330 : fy - 215; U.outdoor(y0, t, S0, { rocks: true }); D.mono('#2a2a40', 0.3);
    if (!y0) { // the chest sits just under his first hole
      at(TOP[0].x + 40, S0 + 220, 0.75, () => D.P.chest(0)); if (t > 14.6) K.alpha(prog(t, 14.6, 15), () => { line([[TOP[0].x + 40, S0 + TOP[0].d + 6], [TOP[0].x + 40, S0 + 175]], '#ff8787', 3); K.T('1 FOOT AWAY', TOP[0].x + 200, S0 + 185, 20, '#ff8787', { spacing: 2 }); });
      for (const h of TOP) { mound(h.x, S0, depthOf(h, t)); hole(h.x, S0, depthOf(h, t)); }
      digger(U.him, TOP, t, S0, (h, d) => M.sit(U.him, h.x + 90, S0, S, t, { seat: S0 - 40, lean: 20, tilt: 20, expr: 'sad' }));
      const ft = Math.max(...TOP.map((h) => depthOf(h, t))) / 30; U.tag(y0, t > 14 ? 'GAVE UP' : 'HOLE #' + TOP.filter((h) => t >= h.a).length, '#ff8787'); U.counter(y0, 'DEEPEST HOLE', Math.round(ft) + ' FT', '#ff8787');
      return; }
    const d = depthOf(KAI, t); const open = M.smooth(prog(t, FOUND, FOUND + 0.5));
    mound(KAI.x, S0, d); hole(KAI.x, S0, Math.max(d, open > 0 ? KAI.d + 40 : 0)); at(KAI.x + 40, S0 + KAI.d + 40, 0.85, () => D.P.chest(open));
    if (open > 0) for (let i = 0; i < 6; i++) L.coin(KAI.x + 40 + i * 14, S0 + KAI.d - 30 - Math.abs(Math.sin(t * 5 + i)) * 50 * open, 11, t * 5 + i);
    if (t < FOUND + 0.1) digger('kai', [KAI], t, S0); else M.transition(t, FOUND + 0.1, 0.35, () => A.chop('kai', KAI.x, S0 + KAI.d, S, FOUND, { tool: 'shovel', period: 0.7, t0: KAI.a, low: 66, len: 150 }), () => M.celebrate('kai2', KAI.x + 10, S0 + KAI.d, S, t, FOUND + 0.5, { height: 40 }));
    U.tag(y0, open > 0 ? 'FOUND IT' : 'DIGS ONE HOLE', GREEN); U.counter(y0, open > 0 ? 'GOLD' : 'DEPTH', open > 0 ? '$$$' : Math.round(d / 30) + ' FT', open > 0 ? GOLD : GREEN);
  } });
