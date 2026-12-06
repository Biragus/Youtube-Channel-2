// PULL YOUR OWN WEIGHT. Kai drags a sled loaded with MY GOALS up a snowy hill, rope over his shoulder, leaning into every step.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const S = 0.72; const TOPX = 860; const DONE = 5.2;
const hill = (x) => (x < 100 ? 1520 : (x > TOPX ? 1520 - (TOPX - 100) * 0.62 : 1520 - (x - 100) * 0.62));
module.exports = makeShort(CUT, (t) => {
  dark(800); const c = K.ctx(); const d = lerp(0, TOPX - 150, prog(t, 0.2, DONE)) - Math.max(0, Math.sin(t * 5.5)) * 6; const x = 120 + d; const up = t > DONE;
  camera({ x: lerp(500, 620, prog(t, 0, DONE)), y: lerp(1320, 1050, M.smooth(prog(t, 0, DONE))), z: 1.0, t }, () => {
    for (let i = 0; i < 60; i++) circle((rnd(i) * 1400 + t * 30) % 1400 - 100, (rnd(i + 3) * 1600 + t * 120) % 1600 + 300, 3 + rnd(i) * 3, 'rgba(255,255,255,0.5)');
    c.fillStyle = '#2f3746'; c.beginPath(); c.moveTo(-300, 1520); for (let xx = -300; xx <= 1400; xx += 20) c.lineTo(xx, hill(xx)); c.lineTo(1400, 2400); c.lineTo(-300, 2400); c.closePath(); c.fill(); c.strokeStyle = '#e9ecef'; c.lineWidth = 10; c.beginPath(); for (let xx = -300; xx <= 1400; xx += 20) xx === -300 ? c.moveTo(xx, hill(xx)) : c.lineTo(xx, hill(xx)); c.stroke();
    const sx = x - 230; const sy = hill(sx); const ang = -Math.atan(0.62) * (sx > 100 && sx < TOPX ? 1 : 0);
    at(sx, sy, 1, () => { card(-90, -26, 180, 18, '#8a5a3c', 6); card(-70, -110, 140, 84, '#c2410c', 10); label('MY GOALS', 0, -68, 18, '#ffe8cc', { spacing: 2 }); line([[-100, -8], [100, -8]], '#495057', 5); }, ang);
    if (up) { M.celebrate('kai2', TOPX - 20, hill(TOPX - 20), S, t, DONE); confetti(t, DONE, TOPX, hill(TOPX) - 700, 300); spot(TOPX, hill(TOPX) - 200, 260, 'rgba(57,255,20,0.25)'); line([[sx + 80, sy - 30], [TOPX - 60, hill(TOPX) - 100]], '#ced4da', 3); }
    else { const p = M.onGround(M.gait(120, d, 0, S, 'walk', { profile: true, stride: 70, lean: 28 }), hill); const sh = [p.hip[0] + 60 * S, p.hip[1] - 120 * S];
      M.figure({ spec: 'kai', ...p, handR: [sh[0] + 10, sh[1] + 6], handL: [sh[0] - 4, sh[1] + 30], expr: 'determined' }); line([[sh[0] + 6, sh[1] + 8], [sx + 80, sy - 30]], '#ced4da', 4); }
  });
  D.finish(t, { vignette: 0.55 });
  title(up ? 'YOU PULLED IT UP.' : 'PULL YOUR OWN WEIGHT.', up ? GREEN : '#ffffff', 300, 66, up ? GREEN : undefined);
});
