// LIGHTER IS FASTER. Kai trudges under a stack of boxes: SCROLLING, DRAMA, EXCUSES, OTHERS' OPINIONS. He drops them and runs.
const K = require('../engine/kit'); const M = require('../engine/motion');
const { GREEN, lerp, prog, at, card, line } = K;
const { dark, label, makeShort, title, camera, confetti } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 0.95; const DROP = 2.9; const GO = 3.6; const BOX = ['SCROLLING', 'DRAMA', 'EXCUSES', "THEIR OPINIONS"];
module.exports = makeShort(CUT, (t) => {
  dark(900); const walkD = M.smooth(prog(t, 0.2, DROP)) * 180; const runD = t > GO ? (t - GO) ** 1.3 * 520 : 0; const x = 150 + walkD + runD; const dropX = 150 + 180;
  camera({ x: Math.max(540, x + 120), y: 1100, z: 1.0, t }, () => {
    line([[-200, FY], [4000, FY]], 'rgba(255,255,255,0.15)', 4); for (let i = 0; i < 30; i++) line([[i * 160, FY + 40], [i * 160 + 80, FY + 40]], 'rgba(255,255,255,0.06)', 4);
    const fall = prog(t, DROP, DROP + 0.7);
    BOX.forEach((s, i) => { const w = 170 + (i % 2) * 30; let bx; let by; let rot = 0;
      if (t < DROP) { bx = x - 40 + Math.sin(t * 3 + i) * 6; by = FY - 330 * S - i * 72 - Math.abs(Math.sin(t * 4)) * 4; rot = Math.sin(t * 2 + i) * 0.04; }
      else { bx = dropX - 60 - i * 70 * fall; by = lerp(FY - 330 * S - i * 72, FY - 36 - (i % 2) * 64, fall ** 2); rot = fall * (i % 2 ? -0.5 : 0.4); }
      at(bx, by, 1, () => { card(-w / 2, -34, w, 68, '#6b4a2f', 6, '#3b2a20', 3); label(s, 0, 2, 18, '#f4efe6', { spacing: 1 }); }, rot); });
    if (t < DROP) { const p = M.gait(150, walkD, FY, S, 'walk', { profile: true, stride: 70, lean: 18 }); M.figure({ spec: 'kai', ...p, hip: [p.hip[0], p.hip[1] + 14], handL: [x - 30, FY - 340 * S], handR: [x + 10, FY - 336 * S], expr: 'tired' }); }
    else if (t < GO) { const k = M.smooth(prog(t, DROP, DROP + 0.4)); M.figure({ spec: 'kai', ...M.stand(dropX, FY, S, t, { lean: lerp(18, 0, k) }), profile: true, armL: [lerp(170, 10, k), 10], armR: [lerp(170, 10, k), 10], expr: t > DROP + 0.4 ? 'determined' : 'tired' }); }
    else M.figure({ spec: t > GO + 1.6 ? 'kai2' : 'kai', ...M.gait(dropX, runD, FY, S, 'run', { profile: true }), expr: 'happy' });
  });
  title(t > GO ? 'LIGHTER IS FASTER.' : (t > DROP ? 'DROP IT.' : 'CARRYING TOO MUCH?'), t > GO ? GREEN : '#ffffff', 300, 70, t > GO ? GREEN : undefined);
});
