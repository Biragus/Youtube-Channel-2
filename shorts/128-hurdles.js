// CLEAR EVERY HURDLE. Kai sprints down the track; hurdles labelled FEAR, NO MONEY, DOUBT. He clears each one and breaks the tape.
const K = require('../engine/kit'); const M = require('../engine/motion'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line } = K;
const { dark, label, makeShort, title, camera, confetti, ground } = require('./lib');
const CUT = 6.8; const FY = 1350; const S = 0.8; const V = 470; const X0 = 120; const H = [['FEAR', 900], ['NO MONEY', 1500], ['DOUBT', 2100]]; const FIN = 2650; const DONE = (FIN - X0) / V + 0.3;
module.exports = makeShort(CUT, (t) => {
  const run = Math.min(t, DONE - 0.3); const x = X0 + run * V; const done = t > DONE; const camX = Math.max(540, Math.min(x + 160, FIN - 260));
  camera({ x: camX, y: 1100, z: 1.0, t }, () => {
    BD.track(t, FY); D.mono('#26304a', 0.3);
    ground(FY, -600, 3600); for (let i = 0; i < 40; i++) line([[i * 120, FY + 60], [i * 120 + 70, FY + 60]], 'rgba(255,255,255,0.08)', 4);
    H.forEach(([s, hx]) => { line([[hx - 50, FY], [hx - 50, FY - 150]], '#ced4da', 8); line([[hx + 50, FY], [hx + 50, FY - 150]], '#ced4da', 8); card(hx - 60, FY - 170, 120, 26, '#e03131', 6); const sx = hx - camX + 540; K.alpha(Math.max(0, Math.min(1, (880 - sx) / 80)), () => label(s, hx, FY - 210, 26, '#ff8787', { spacing: 3 })); });
    card(FIN - 6, FY - 420, 12, 420, '#adb5bd', 4); if (!done) line([[FIN, FY - 230], [FIN, FY - 230]], GREEN, 6); line([[FIN, FY - 230], [FIN + (done ? -40 : 0), FY - 230 + (done ? 120 : 0)]], GREEN, 6);
    if (done) { M.celebrate('kai2', FIN + 40, FY, S, t, DONE); confetti(t, DONE, FIN, FY - 700, 400); }
    else { const p = M.gait(X0, run * V, FY, S, 'run', { profile: true }); let air = 0; let tuck = 0;
      for (const [, hx] of H) { const k = (x - (hx - 150)) / 300; if (k > 0 && k < 1) { air = Math.sin(k * Math.PI) * 150; tuck = Math.sin(k * Math.PI); } }
      if (air) { p.hip = [p.hip[0], p.hip[1] - air]; p.footR = [x + 70 * S, p.hip[1] + 120 * S]; p.footL = [x - 60 * S, p.hip[1] + (110 - 40 * tuck) * S]; p.lean = 22; }
      M.figure({ spec: 'kai', ...p, expr: 'determined' }); }
  });
  D.finish(t, { vignette: 0.55 });
  title(done ? 'NOTHING STOPPED YOU.' : 'CLEAR EVERY HURDLE.', done ? GREEN : '#ffffff', 300, 66, done ? GREEN : undefined);
});
