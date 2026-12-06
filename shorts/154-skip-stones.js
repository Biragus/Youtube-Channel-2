// ONE MORE SKIP. Kai throws side-arm across the lake: 1 skip, sinks. 3 skips. Then one that skips, and skips, and skips to the far shore.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const WY = 1300; const S = 0.9; const KX = 200; const THROWS = [[0.6, 1], [2.0, 3], [3.4, 9]]; const FLY = 1.6;
module.exports = makeShort(CUT, (t) => {
  dark(800); const c = K.ctx(); const best = THROWS.filter(([a]) => t > a + 0.4).reduce((m, [, n]) => Math.max(m, n), 0); const win = t > THROWS[2][0] + FLY;
  camera({ x: 560, y: 1140, z: 1.0, t }, () => {
    card(-200, WY - 20, KX + 260, 800, '#141823', 6); c.fillStyle = '#0d3b66'; c.fillRect(KX + 60, WY, 1300, 700); card(960, WY - 30, 400, 800, '#1f2a1e', 10);
    // side-arm throw: arm back low, body turns, whips flat across
    const cur = THROWS.find(([a]) => t < a + 0.7) ?? THROWS[2]; const k = t - cur[0];
    const arm = k < -0.4 ? 20 : (k < 0 ? lerp(20, -110, M.smooth((k + 0.4) / 0.4)) : (k < 0.15 ? lerp(-110, 80, M.smoother(k / 0.15)) : lerp(80, 40, M.smooth((k - 0.15) / 0.5))));
    const lean = k > -0.2 && k < 0.3 ? lerp(-8, 24, M.smooth((k + 0.2) / 0.4)) : 4;
    if (win && t > THROWS[2][0] + FLY + 0.2) M.celebrate('kai2', KX, WY - 20, S, t, THROWS[2][0] + FLY + 0.2);
    else M.figure({ spec: 'kai', hip: [KX, WY - 20 - 140 * S], ground: WY - 20, s: S, profile: true, lean, footL: [KX - 40, WY - 20], footR: [KX + 46, WY - 20], armR: [arm, -20], armL: [lerp(30, -40, M.smooth((k + 0.2) / 0.4)), 20], expr: 'determined' });
    // stones: each bounce shorter and lower, rings where it touched the water
    THROWS.forEach(([a, n], i) => { if (t < a) return; const f = (t - a) / FLY; const dist = [180, 420, 780][i]; const x0 = KX + 100;
      for (let b = 0; b < n; b++) { const bx = x0 + dist * (1 - 0.82 ** (b + 1)) / (1 - 0.82 ** n); const tb = (1 - 0.82 ** (b + 1)) / (1 - 0.82 ** n); if (f > tb) { const rk = Math.min(1, (f - tb) * 3); K.alpha(1 - rk, () => { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; c.beginPath(); c.ellipse(bx, WY + 6, 20 + rk * 40, 5 + rk * 8, 0, 0, Math.PI * 2); c.stroke(); }); } }
      if (f < 1) { let prevT = 0; let px = x0; for (let b = 0; b < n; b++) { const tb = (1 - 0.82 ** (b + 1)) / (1 - 0.82 ** n); const bx = x0 + dist * tb; if (f <= tb) { const u = (f - prevT) / (tb - prevT); circle(lerp(px, bx, u), WY - 4 - Math.sin(u * Math.PI) * 90 * 0.8 ** b, 9, '#ced4da'); break; } prevT = tb; px = bx; } } });
    if (win) confetti(t, THROWS[2][0] + FLY, 900, 800, 300);
  });
  K.at(540, 430, 1, () => pill(win ? 'ALL THE WAY' : `SKIPS: ${best}`, 0, 0, 30, win ? GREEN : '#ffffff', { border: win ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(win ? 'ALL THE WAY ACROSS.' : 'ONE MORE SKIP.', win ? GREEN : '#ffffff', 300, 70, win ? GREEN : undefined);
});
