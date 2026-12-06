// DON'T WAIT FOR PERFECT. Three runners in the blocks. BANG. Kai explodes out; the others are still adjusting, still waiting.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, npc } = require('./lib');
const CUT = 6.8; const S = 0.62; const GUN = 1.4; const LANES = [1060, 1240, 1420];
module.exports = makeShort(CUT, (t) => {
  dark(900); const go = t > GUN; const camX = 540;
  camera({ x: camX, y: 1240, z: 1.0, shake: impact(t, GUN, 10), t }, () => {
    LANES.forEach((fy, i) => { line([[-200, fy], [2200, fy]], 'rgba(255,255,255,0.15)', 3); card(130, fy - 30, 30, 30, '#495057', 4);
      const kai = i === 2; const x0 = 170;
      if (!kai || !go) { // set position: hands down at the line, hips up, one knee forward
        const adj = !kai && go ? Math.sin(t * 6 + i) * 6 : 0; M.figure({ spec: kai ? 'kai' : npc(['#1c7ed6', '#e8590c'][i], ['curly', 'bun'][i]), hip: [x0 + 10, fy - 110 * S + adj], ground: fy, s: S, profile: true, lean: 70, tilt: -50, footL: [x0 - 50, fy], footR: [x0 + 20, fy], handL: [x0 + 120, fy], handR: [x0 + 126, fy], expr: kai ? 'determined' : (go ? 'worried' : 'neutral') });
        if (!kai && go) K.alpha(prog(t, GUN + 0.5, GUN + 0.8), () => label(['NOT READY', 'WAITING FOR PERFECT'][i], x0 + 300, fy - 70, 22, '#ff8787', { spacing: 2 })); }
      else { const k = t - GUN; const d = Math.min(600, k < 0.6 ? k * k * 400 : 144 + (k - 0.6) * 520); if (d >= 600) { M.celebrate('kai2', x0 + 600, fy, S, t, GUN + (600 - 144) / 520 + 0.6); return; } const lean = lerp(55, 12, M.smooth(k / 0.8)); const p = M.gait(x0, d, fy, S, 'run', { profile: true, lean: lean - 14 }); M.figure({ spec: k > 3 ? 'kai2' : 'kai', ...p, expr: 'determined' }); if (k > 3.4) confetti(t, GUN + 3.4, x0 + d, fy - 700, 300); }
    });
    if (t > GUN - 0.05 && t < GUN + 0.25) K.alpha(1 - prog(t, GUN, GUN + 0.25), () => label('BANG', camX, 760, 120, '#ffd43b', { spacing: 10 }));
  });
  if (!go) K.at(540, 430, 1, () => pill(t < 0.7 ? 'ON YOUR MARKS' : 'SET', 0, 0, 32, '#ffffff'));
  D.finish(t, { vignette: 0.55 });
  title(go ? 'GO NOW.' : 'DON\'T WAIT FOR PERFECT.', go ? GREEN : '#ffffff', 300, go ? 90 : 58, go ? GREEN : undefined);
});
