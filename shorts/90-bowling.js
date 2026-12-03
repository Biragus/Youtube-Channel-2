// STRIKE. Pins labelled FEAR, DOUBT, EXCUSES. Kai steps up, swings the ball called ACTION back and rolls it. Strike.
// Seen from the side: the lane runs left to right, so the bowl reads clearly (approach, back swing, low release, follow-through).
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, RED, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, confetti } = require('./lib');
const CUT = 6.8; const FY = 1300; const T0 = 0.6; const ROLL = T0 + 1.1; const HIT = 3.5; const S = 1.1;
const PINS = [['FEAR', 660], ['DOUBT', 750], ['EXCUSES', 840]];
module.exports = makeShort(CUT, (t) => {
 const hit = t > HIT;
  camera({ x: lerp(540, 560, prog(t, ROLL, HIT)), y: 1000, z: lerp(1, 1.04, prog(t, ROLL, HIT)), shake: impact(t, HIT, 18), t }, () => {
    BD.alley(t, FY); D.mono('#2a2440', 0.3);
    D.grad(-200, FY, 1480, 46, '#d9a66a', '#8a5a3c'); for (let i = 0; i < 30; i++) line([[i * 50 - 200, FY], [i * 50 - 200, FY + 46]], 'rgba(90,60,30,0.3)', 2); D.grad(-200, FY, 1480, 8, 'rgba(255,255,255,0.35)', 'rgba(255,255,255,0)'); D.grad(560, FY - 4, 420, 8, '#5c3d24', '#3b2a20', 3);
    PINS.forEach(([s, x], i) => { const f = hit ? prog(t, HIT + i * 0.06, HIT + 1.0) : 0;
      at(x + f * (40 + i * 30), FY - f * (700 - i * 120) + f * f * 900, 1, () => D.P.pin(s), f * (5 + i * 2) * (i === 0 ? -1 : 1)); });
    let ball = null; const bs = 48;
    if (t < T0) { const r = A.work('kai', 200, FY, S, t, { handR: [260, FY - 175], handL: [250, FY - 185], expr: 'determined' }); ball = [r.handR[0] + 8, r.handR[1] - 10]; }
    else if (!hit && t < ROLL) { const r = A.bowl('kai', 200, FY, S, t, T0); ball = r.ball; }
    else if (!hit) { A.bowl('kai', 200, FY, S, t, T0); const k = prog(t, ROLL, HIT); ball = [lerp(430, 630, k), FY - bs]; }
    else M.celebrate('kai2', 360, FY, S, t, HIT + 0.1);
    if (ball && ball[1] > FY - bs - 6) D.shadow(ball[0], FY + 2, bs * 1.2, 0.45); if (ball) at(ball[0], ball[1], 1, () => { D.P.ball(bs, '#40c057', '#145524', t > ROLL ? (t - ROLL) * 9 : 0); label('ACTION', 0, 18, 13, '#ffffff', { spacing: 1 }); });
    if (hit) confetti(t, HIT, 760, 900);
  });
  D.finish(t, { vignette: 0.55 });
  title(hit ? 'STRIKE.' : 'ONE ROLL.', hit ? GREEN : '#ffffff', 300, 90, hit ? GREEN : undefined);
});
