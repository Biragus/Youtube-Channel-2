// 1,000 SHOTS. Kai shoots: off the rim, short, off the board. The count climbs. Then: swish.
const K = require('../engine/kit'); const PH = require('../engine/physics'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 1.0; const KX = 250; const RX = 760; const RY = 820; const SH = [0.9, 2.3, 3.7, 5.0]; const FL = 0.85;
// where each shot ends up: rim-out, short, off the board, swish
const AIMS = [[RX + 58, RY - 6], [RX - 92, RY + 4], [RX + 96, RY - 130], [RX + 2, RY - 4]];
const SIMS = SH.map((a, i) => { const p0 = [KX + 90, FY - 400]; const [vx, vy] = PH.aim(p0, AIMS[i], FL); const b = PH.body({ x: p0[0], y: p0[1], vx, vy, w: -6, r: 34, mass: 1, e: 0.6, f: 0.3, name: 'ball' });
  return PH.simulate([b], { floor: FY, walls: [[RX + 96, -1]], statics: [[RX - 64, RY, 6], [RX + 70, RY, 6]], zones: [{ x0: RX - 60, x1: RX + 64, y0: RY, y1: RY + 84, drag: 6 }] }, a, a + 2.4); });
const ball = (x, y, t) => { if (y > 1300) D.shadow(x, 1424, 40, 0.4); at(x, y, 1, () => D.P.basketball(34, t * 8)); };
module.exports = makeShort(CUT, (t) => {
 const swish = t > SH[3] + FL; const count = Math.floor(lerp(1, 1000, prog(t, 0.5, SH[3] + FL) ** 3));
  camera({ x: 540, y: 1100, z: 1.04, shake: impact(t, SH[3] + FL, 8), t }, () => {
    BD.court(t, FY); D.mono('#2a2a40', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    D.shadow(RX + 110, FY + 4, 90, 0.45); D.hgrad(RX + 96, RY - 240, 24, FY - RY + 240, '#adb5bd', '#495057', 6); D.grad(RX + 60, RY - 220, 34, 250, 'rgba(220,235,255,0.55)', 'rgba(160,190,230,0.25)', 4); K.ctx().strokeStyle = '#e9ecef'; K.ctx().lineWidth = 6; K.ctx().strokeRect(RX + 60, RY - 220, 34, 250); K.ctx().strokeStyle = '#e03131'; K.ctx().lineWidth = 4; K.ctx().strokeRect(RX + 66, RY - 90, 22, 70);
    if (swish) spot(RX, RY, 240, 'rgba(57,255,20,0.3)');
    const net = swish ? Math.sin((t - SH[3] - FL) * 18) * 10 * Math.exp(-(t - SH[3] - FL) * 3) : 0;
    D.P.net(RX - 60, RY, 124, 84, net / 10);
    D.hgrad(RX - 66, RY - 6, 136, 12, '#ff6b6b', '#a61e1e', 6);
    // the shot: dip, rise, push the ball up off the fingertips
    const cur = SH.findIndex((a) => t < a + FL); const ta = SH[Math.max(0, cur)]; const k = t - ta;
    const dip = cur >= 0 ? (k < 0 ? M.smooth((k + 0.45) / 0.35) : Math.max(0, 1 - k / 0.12)) : 0; const push = cur >= 0 && k > -0.1 ? M.smooth((k + 0.1) / 0.2) : 0;
    const hb = [KX + 40 + push * 40, FY - 260 * S + dip * 50 - push * 110];
    if (swish) M.celebrate('kai2', KX, FY, S, t, SH[3] + FL);
    else A.work('kai', KX, FY, S, t, { crouch: dip * 40 - push * 6, lean: -2, handR: hb, handL: [hb[0] - 18, hb[1] + 24], expr: 'determined' });
    SH.forEach((a, i) => { if (t < a - 0.6) return; if (t < a) { if (i === Math.max(0, cur) && !swish) ball(hb[0] + 10, hb[1] - 36, 0); return; } if (t > a + 2.4 || (i < 3 && t > SH[i + 1] - 0.6)) return; const [x, y, r] = SIMS[i].at(t, 0); ball(x, y, r / 8); });
    if (swish) confetti(t, SH[3] + FL, RX, RY - 500, 300);
  });
  K.at(540, 420, 1, () => pill(`SHOTS: ${count.toLocaleString('en-US')}`, 0, 0, 32, swish ? GREEN : '#ffffff', { border: swish ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(swish ? 'SWISH.' : 'MISS. MISS. MISS.', swish ? GREEN : '#ffffff', 300, swish ? 96 : 72, swish ? GREEN : undefined);
});
