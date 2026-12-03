// 1,000 SHOTS. Kai shoots: off the rim, short, off the board. The count climbs. Then: swish.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 1.0; const KX = 250; const RX = 760; const RY = 820; const SH = [0.9, 2.3, 3.7, 5.0]; const FL = 0.85;
// where each shot ends up: rim-out, short, off the board, swish
const END = [[RX + 50, RY - 10], [RX - 120, RY + 80], [RX + 110, RY - 120], [RX, RY + 10]];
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
    SH.forEach((a, i) => { if (t < a - 0.6) return; if (t < a) { if (i === Math.max(0, cur) && !swish) ball(hb[0] + 10, hb[1] - 36, 0); return; } const f = (t - a) / FL; const [ex, ey] = END[i];
      if (f < 1) ball(lerp(KX + 90, ex, f), lerp(FY - 400, ey, f) - Math.sin(f * Math.PI) * 420, t); else if (f < 1.8) { const g = f - 1; ball(ex + (i === 3 ? 0 : (i === 1 ? -60 : 90)) * g, ey + g * g * 700 + (i === 3 ? 80 * g : -200 * g), t); } });
    if (swish) confetti(t, SH[3] + FL, RX, RY - 500, 300);
  });
  K.at(540, 420, 1, () => pill(`SHOTS: ${count.toLocaleString('en-US')}`, 0, 0, 32, swish ? GREEN : '#ffffff', { border: swish ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(swish ? 'SWISH.' : 'MISS. MISS. MISS.', swish ? GREEN : '#ffffff', 300, swish ? 96 : 72, swish ? GREEN : undefined);
});
