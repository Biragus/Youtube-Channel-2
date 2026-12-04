// SAME SEED. TWO GARDENERS. Top: he plants, then keeps digging the seed back up to check on it; it never grows.
// Bottom: Kai plants once and waters it every day; a sprout, a sapling, then a tree with gold coins on it.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 21; const S = 0.66; const SX = 560; const CHECKS = [3.2, 7.0, 10.8, 14.2]; const WATERS = [2.0, 5.0, 8.0, 11.0, 14.0];
const BEATS = [[0, 'WEEK 1'], [4, 'WEEK 4'], [8, 'MONTH 3'], [12, 'MONTH 6'], [15, 'YEAR 1']];
const can = (x, y, tilt) => at(x, y, 1, () => { D.grad(-26, -24, 52, 46, '#4dabf7', '#1c6fb8', 8); line([[24, -10], [54, -34]], '#1c6fb8', 7); line([[-24, -16], [-40, -2]], '#1c6fb8', 5); }, tilt);
function tree(x, g, k, t) { if (k <= 0) return; const c = K.ctx(); const h = 20 + k * 300; line([[x, g], [x + Math.sin(t) * 4 * k, g - h]], '#6b4a2f', 6 + k * 16);
  if (k > 0.2) { const r = 20 + (k - 0.2) * 150; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; c.fillStyle = i % 2 ? '#2f9e44' : '#37b24d'; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.5, g - h + Math.sin(a) * r * 0.35, r * 0.6, 0, Math.PI * 2); c.fill(); } D.glow(x, g - h, r * 1.3, 'rgba(120,255,140,0.12)'); }
  else { c.fillStyle = '#51cf66'; c.beginPath(); c.ellipse(x - 10, g - h, 12, 6, -0.5, 0, Math.PI * 2); c.ellipse(x + 10, g - h, 12, 6, 0.5, 0, Math.PI * 2); c.fill(); }
  if (k > 0.75) for (let i = 0; i < 7; i++) L.coin(x - 90 + (i % 4) * 60 + (i > 3 ? 30 : 0), g - h - 30 + (i > 3 ? 70 : 0), 14, t * 3 + i); }
module.exports = U.make({ cut: CUT, zoom: 1.1, head: ['SAME SEED.', 'TWO GARDENERS.', GREEN], beats: BEATS, lessonAt: 17.6, lesson: ['HE KEPT CHECKING.', 'KAI KEPT WATERING.', GREEN],
  draw: (y0, t, fy) => {
    const S0 = fy - 40; U.outdoor(y0, t, S0, { sky: '#14203a', sky2: '#3a3a5a', moon: false, ground: '#4a3424', ground2: '#2a1d14', grass: '#4e7538' }); D.mono('#26304a', 0.28);
    D.grad(SX - 90, S0 - 6, 180, 16, '#5c3d24', '#3b2a20', 8);
    if (!y0) { // dig up, look, put back; nothing grows
      const i = CHECKS.findIndex((c) => t < c + 1.4); const c0 = CHECKS[Math.max(0, i === -1 ? CHECKS.length - 1 : i)]; const k = t - c0;
      const dig = k > -0.4 && k < 1.2 ? Math.sin(Math.min(1, (k + 0.4) / 1.6) * Math.PI) : 0; const seedUp = k > 0 && k < 0.9 ? Math.sin(k / 0.9 * Math.PI) : 0;
      const r = A.work(U.him, SX - 110, S0, S, t, { crouch: 70 * dig, lean: 46 * dig, handR: [SX - 6, S0 - 140 + dig * 130 - seedUp * 90], handL: [SX - 30, S0 - 130 + dig * 120], expr: t > 9 ? 'angry' : 'worried' });
      if (seedUp > 0) { circle(r.handR[0] + 6, r.handR[1] - 8, 8, '#8a5a3c'); line([[r.handR[0] + 6, r.handR[1] - 14], [r.handR[0] + 10, r.handR[1] - 26]], '#51cf66', 3); }
      const ft = t > 15 ? '0 FRUIT' : 'STILL NOTHING'; U.tag(y0, 'DIGS IT UP TO CHECK', '#ff8787'); U.counter(y0, 'HARVEST', t > 2 ? ft : '-', '#ff8787'); return; }
    const grow = M.smooth(prog(t, 1.0, 15.0)); tree(SX, S0 - 6, grow, t);
    const w = WATERS.findIndex((c) => t < c + 1.3); const c0 = WATERS[Math.max(0, w === -1 ? WATERS.length - 1 : w)]; const k = t - c0; const pour = k > -0.3 && k < 1.0 ? Math.sin(Math.min(1, (k + 0.3) / 1.3) * Math.PI) : 0;
    if (t < 15.4) { const r = A.work(t > 13 ? 'kai2' : 'kai', SX - 190, S0, S, t, { handR: [SX - 110 + pour * 30, S0 - 150 + pour * 10], armL: [10, 8], lean: 6 + pour * 10, expr: 'determined', look: 0.4 }); can(r.handR[0] + 20, r.handR[1] + 6, pour * 0.7);
      if (pour > 0.5) for (let i = 0; i < 6; i++) { const f = ((t * 3 + i / 6) % 1); line([[r.handR[0] + 74 + f * 10, r.handR[1] - 16 + f * 120], [r.handR[0] + 76 + f * 10, r.handR[1] - 4 + f * 120]], 'rgba(120,190,255,0.8)', 3); } }
    else { M.celebrate('kai2', SX - 190, S0, S, t, 15.4); L.confetti(t, 15.4, SX, S0 - 600, 300); }
    U.tag(y0, 'WATERS IT EVERY DAY', GREEN); U.counter(y0, 'HARVEST', grow > 0.75 ? Math.round(lerp(0, 4800, prog(grow, 0.75, 1))) : (grow > 0.05 ? 'GROWING' : '-'), GREEN);
  } });
