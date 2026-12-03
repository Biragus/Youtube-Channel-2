// KEEP DIGGING. A cross-section of the ground: Kai digs, swing after swing, the hole gets deeper. The next swing hits the chest.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot, coin } = require('./lib');
const CUT = 6.8; const TOP = 1000; const P = 0.7; const HIT = 4.75; const S = 0.85; const KX = 440; const CHEST = 1500;
const swings = (t) => Math.max(0, Math.floor((t - 0.3 + P * 0.38) / P));
module.exports = makeShort(CUT, (t) => {
 const found = t > HIT; const depth = Math.min(CHEST - TOP - 40, swings(Math.min(t, HIT)) * 62); const floor = TOP + depth;
  camera({ x: 540, y: lerp(1050, 1180, M.smooth(prog(t, 0.5, HIT))), z: 1.0, shake: impact(t, HIT, 16), t }, () => {
    BD.country(t, TOP); D.mono('#2a2a40', 0.3);
    card(-200, TOP, 1500, 1200, '#3b2a20', 0); for (let i = 0; i < 40; i++) circle(rnd(i) * 1080, TOP + 40 + rnd(i + 7) * 900, 6 + rnd(i + 3) * 8, 'rgba(0,0,0,0.18)');
    line([[-200, TOP], [1300, TOP]], '#5c4433', 6);
    card(330, TOP, 330, depth, '#120d0a', 0); line([[330, TOP], [330, floor]], '#5c4433', 5); line([[660, TOP], [660, floor]], '#5c4433', 5);
    at(560, CHEST, 1, () => { if (found) spot(0, 0, 260, 'rgba(242,193,78,0.5)'); card(-80, -50, 160, 100, '#8a5a3c', 10, GOLD, 5); card(-80, -16, 160, 10, GOLD, 0); if (found) for (let k = 0; k < 4; k++) coin(-50 + k * 34, -70 - Math.abs(Math.sin(t * 5 + k)) * 30, 18, t * 5 + k); });
    if (found) { M.celebrate('kai2', KX, floor, S, t, HIT + 0.25); confetti(t, HIT + 0.2, 500, floor - 500, 300); }
    else { const r = A.chop('kai', KX, floor, S, t, { tool: 'shovel', period: P, t0: 0.3, low: 66, len: 170, expr: t > 3 ? 'tired' : 'determined' }); const sp = ((t - 0.3) / P) % 1;
      if (sp > 0.62 && sp < 0.95) for (let i = 0; i < 6; i++) { const k = (sp - 0.62) / 0.33; circle(r.head[0] - k * (120 + i * 30), r.head[1] - Math.sin(k * Math.PI) * (160 + i * 20), 9, '#5c4433'); } }
  });
  K.at(540, 420, 1, () => pill(found ? 'FOUND IT' : `${(depth / 62 * 0.5 + 0.5).toFixed(1)} FT DOWN`, 0, 0, 30, found ? GOLD : '#ffffff', { border: found ? GOLD : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(found ? 'THE NEXT SWING.' : 'KEEP DIGGING.', found ? GOLD : '#ffffff', 300, 76, found ? GOLD : undefined);
});
