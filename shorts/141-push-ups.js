// 1 TO 100. Side view: Kai does push-ups, the count climbs, his arms shake near the end; at 100 he springs up in the suit.
const K = require('../engine/kit'); const M = require('../engine/motion'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, line } = K;
const { dark, makeShort, title, camera, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 1.1; const UP = 5.4; const KX = 420;
const reps = (t) => t * 1.4 + 0.8 * prog(t, 0, UP) ** 2 * t * 0; // a steady rhythm
module.exports = makeShort(CUT, (t) => {
  const r = reps(t); const ph = (r % 1); const down = Math.sin(ph * Math.PI); const done = t > UP; const shake = t > 3.6 && !done ? Math.sin(t * 60) * 3 : 0;
  const count = Math.min(100, Math.floor(lerp(1, 100, prog(t, 0.2, UP) ** 2)));
  camera({ x: 540, y: 1160, z: 1.1, t }, () => {
    BD.gym(t, FY); D.mono('#272b3c', 0.3);
    spot(540, FY - 120, 420); line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    if (done) { M.celebrate('kai2', 540, FY, S, t, UP + 0.1); confetti(t, UP, 540, FY - 800, 400); }
    else { // plank: feet behind, hands under the shoulders; the hips and chest drop together
      const hand = [KX + 140, FY]; const hip = [KX, FY - 120 + down * 60 + shake];
      M.figure({ spec: 'kai', hip, ground: FY, s: S, profile: true, footL: [KX - 200, FY], footR: [KX - 190, FY - 6], lean: 62 + down * 10, tilt: -50 - down * 8, handL: [hand[0] - 10, hand[1]], handR: hand, elbow: -1, expr: t > 3.6 ? 'tired' : 'determined' }); }
  });
  K.at(540, 420, 1, () => pill(`PUSH-UPS: ${count}`, 0, 0, 32, done ? GREEN : '#ffffff', { border: done ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(done ? '100. NOT 1.' : 'ONE MORE.', done ? GREEN : '#ffffff', 300, 80, done ? GREEN : undefined);
});
