// FOUR BUILDERS. SAME BRICKS. One stops after a few, one rushes a crooked wall that falls, one waits for the perfect brick,
// Kai lays a few every day, straight, and it becomes a house.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 20; const S = 0.62; const BW = 46; const BH = 24; const BEATS = [[0, 'WEEK 1'], [4, 'MONTH 2'], [8, 'MONTH 6'], [12, 'YEAR 1']];
const P = (col, hair) => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: 'tee', color: col }, pants: '#2b2f3a', shoes: '#e5e5e5' });
const brick = (x, y, col = '#b5543c', rot = 0) => at(x, y, 1, () => { D.grad(-BW / 2, -BH / 2, BW - 2, BH - 2, col, '#6b2a1c', 3); line([[-BW / 2 + 3, -BH / 2 + 3], [BW / 2 - 5, -BH / 2 + 3]], 'rgba(255,255,255,0.25)', 2); }, rot);
// lay n bricks in rows of `per`, from left x0; returns the position of the next brick
function wall(x0, GY, n, per, o = {}) { for (let j = 0; j < n; j++) { const r = Math.floor(j / per); const q = j % per; brick(x0 + q * BW + (r % 2) * BW / 2 + (o.wobble ? Math.sin(j * 1.7) * 6 * r : 0), GY - BH / 2 - r * BH, o.col, o.wobble ? Math.sin(j) * 0.05 * r : 0); } const r = Math.floor(n / per); return [x0 + (n % per) * BW + (r % 2) * BW / 2, GY - BH / 2 - r * BH]; }
function layer(spec, x, GY, t, target, period, expr) { const ph = (t % period) / period; const b = Math.sin(ph * Math.PI); const r = A.work(spec, x, GY, S, t, { crouch: 40 * b, lean: 34 * b, handR: [lerp(x + 40, target[0] - 10, b), lerp(GY - 140, target[1] - 10, b)], handL: [lerp(x + 30, target[0] - 20, b), lerp(GY - 130, target[1] - 4, b)], expr }); if (ph < 0.55) brick(r.handR[0] + 14, r.handR[1] - 6); }
const pile = (x, GY, n) => { for (let j = 0; j < n; j++) brick(x + (j % 3) * BW * 0.7, GY - BH / 2 - Math.floor(j / 3) * BH, '#9c4a36'); };
module.exports = U.makeN({ n: 4, cut: CUT, head: ['FOUR BUILDERS.', 'SAME BRICKS.', GOLD], beats: BEATS, lessonAt: 16.8, lesson: ['BRICK BY BRICK.', 'EVERY SINGLE DAY.', GREEN],
  draw: (i, t, GY, w) => {
    U.laneBg(w, { wall: '#2e3446', wall2: '#1c2030', floor: '#4a4036', window: false }); D.mono(['#24304a', '#2a2440', '#3a2a24', '#22302a'][i], 0.3); const x = w * 0.3; const x0 = x + 130;
    pile(x - 150, GY, 6);
    if (i === 0) { const n = Math.min(9, Math.floor(t * 2.2)); const nxt = wall(x0, GY, n, 10); if (t < 4.2) layer(P('#1c7ed6', 'curly'), x, GY, t, nxt, 0.5, 'neutral'); else M.transition(t, 4.2, 0.5, () => A.work(P('#1c7ed6', 'curly'), x, GY, S, t, {}), () => M.sit(P('#1c7ed6', 'curly'), x, GY, S, t, { seat: GY - 40, lean: 20, tilt: 20, prop: 'phone', armR: [24, -128], expr: 'neutral' }));
      U.tagN('STOPS EARLY', '#74c0fc'); U.counterN('BRICKS', String(n), '#74c0fc'); return; }
    if (i === 1) { // rushes: lays fast and crooked; at 7 s the wall topples; starts over
      const cyc = 7; const k = t % cyc; const fall = M.smooth(prog(k, 6.0, 6.8)); const n = Math.min(40, Math.floor(k * 7)); const c = K.ctx();
      c.save(); c.translate(x0 + 200, GY); c.rotate(fall * 1.2); c.translate(-(x0 + 200), -GY); K.alpha(1 - prog(k, 6.6, 6.9), () => wall(x0, GY, n, 8, { wobble: true })); c.restore();
      const nxt = [x0 + (n % 8) * BW, GY - BH / 2 - Math.floor(n / 8) * BH]; layer(P('#9c36b5', 'bun'), x, GY, t, nxt, 0.16, fall > 0.1 ? 'shock' : 'determined');
      U.tagN('RUSHES IT', '#da77f2'); U.counterN('WALLS FALLEN', String(Math.floor(t / cyc) + (fall > 0.5 ? 1 : 0)), '#da77f2'); return; }
    if (i === 2) { // waits for perfect: picks one up, inspects it, throws it back
      const ph = (t % 2.2) / 2.2; const lift = Math.sin(Math.min(1, ph / 0.6) * Math.PI / 2) * (1 - M.smooth(prog(ph, 0.7, 0.9)));
      const r = A.work(P('#e8590c', 'short'), x, GY, S, t, { handR: [lerp(x - 80, x + 60, lift), lerp(GY - 40, GY - 230, lift)], crouch: (1 - lift) * 40, lean: (1 - lift) * 30, expr: 'worried', look: 0.3 });
      if (ph < 0.85) brick(r.handR[0] + 10, r.handR[1] - 8, '#b5543c', ph * 4); if (ph > 0.7 && ph < 0.85) K.T('NOT PERFECT', r.handR[0] + 40, r.handR[1] - 60, 18, '#ffa94d', { spacing: 2 });
      U.tagN('WAITS FOR PERFECT', '#ffa94d'); U.counterN('BRICKS', '0', '#ffa94d'); return; }
    // Kai: steady, straight rows; by the end, a house with a roof and a lit window
    const total = 48; const n = Math.min(total, Math.floor(prog(t, 0.3, 14) * total)); const nxt = wall(x0, GY, n, 8, { col: '#c2553a' });
    if (n >= total) { const roof = M.smooth(prog(t, 14, 14.8)); const c = K.ctx(); c.fillStyle = '#7a2e22'; c.beginPath(); c.moveTo(x0 - 30, GY - 6 * BH); c.lineTo(x0 + 8 * BW / 2 + 10, GY - 6 * BH - 140 * roof); c.lineTo(x0 + 8 * BW + 50, GY - 6 * BH); c.closePath(); c.fill(); if (roof > 0.8) { D.grad(x0 + 60, GY - 4 * BH, 60, 50, '#ffe3a1', '#f0a84a', 4); D.glow(x0 + 90, GY - 3 * BH, 120, 'rgba(255,200,120,0.4)'); D.grad(x0 + 220, GY - 70, 50, 70, '#5c3d24', '#3b2a20', 4); } }
    if (t < 14.6) layer(t > 12 ? 'kai2' : 'kai', x, GY, t, nxt, 0.55, 'determined'); else M.celebrate('kai2', x, GY, S, t, 14.8);
    U.tagN('KAI: A FEW EVERY DAY', GREEN); U.counterN(n >= total ? 'BUILT' : 'BRICKS', n >= total ? 'A HOME' : String(n), GREEN);
  } });
