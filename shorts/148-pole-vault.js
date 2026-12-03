// OVER THE BAR. A bar labelled COMFORT ZONE. Kai sprints, plants the pole, swings up and over, lands on the mat.
const K = require('../engine/kit'); const M = require('../engine/motion'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line } = K;
const { dark, label, makeShort, title, camera, impact, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 0.75; const X0 = 60; const PLANT = 2.4; const PX = 700; const OVER = 3.3; const LAND = 3.8; const BX = 820; const BH = FY - 560;
module.exports = makeShort(CUT, (t) => {
 const landed = t > LAND;
  camera({ x: lerp(540, 700, prog(t, 0.5, PLANT)), y: lerp(1160, 1060, M.smooth(prog(t, PLANT - 0.3, OVER))), z: lerp(1.0, 0.92, prog(t, PLANT, OVER)), shake: impact(t, LAND, 10), t }, () => {
    BD.track(t, FY); D.mono('#26304a', 0.3);
    line([[-300, FY], [1600, FY]], 'rgba(255,255,255,0.15)', 4); card(BX + 10, FY - 70, 330, 70, '#1c7ed6', 14);
    for (const sx of [BX - 20, BX + 50]) line([[sx, FY], [sx, BH - 40]], '#adb5bd', 8); line([[BX - 40, BH], [BX + 70, BH]], '#ffd43b', 8); label('COMFORT ZONE', BX + 15, BH - 50, 22, '#ffd43b', { spacing: 2 });
    card(PX - 30, FY - 8, 60, 16, '#495057', 4);
    let pole;
    if (t < PLANT) { const d = ((t - 0.3) > 0 ? ((t - 0.3) / (PLANT - 0.3)) ** 1.3 : 0) * (PX - 160 - X0); const p = M.gait(X0, d, FY, S, 'run', { profile: true }); const r = M.figure({ spec: 'kai', ...p, handR: [p.hip[0] + 30, p.hip[1] - 60], handL: [p.hip[0] + 10, p.hip[1] - 40], expr: 'determined' }); pole = [[r.handL[0] - 60, r.handL[1] + 20], [r.handR[0] + 320, r.handR[1] - 80]]; }
    else if (t < LAND) { // the pole bends and swings him up: he travels on an arc around the planted tip
      const k = prog(t, PLANT, LAND); const ang = lerp(-2.3, -0.4, M.smooth(k)); const R = lerp(380, 520, Math.sin(Math.min(1, k * 1.4) * Math.PI / 2)); const hx = PX + Math.cos(ang) * R; const hy = FY - 8 + Math.sin(ang) * R;
      const air = k < 0.75 ? [hx, hy] : [lerp(hx, BX + 160, (k - 0.75) * 4), lerp(hy, FY - 200, ((k - 0.75) * 4) ** 2)];
      const flipBody = M.smooth(prog(t, PLANT + 0.2, OVER)); const g = air[1] + 140 * S;
      if (k < 0.75) pole = [[air[0], air[1] - 30], [PX, FY - 8]]; else pole = [[PX + 120, FY - 400], [PX, FY - 8]];
      at(air[0], air[1], 1, () => K.ctx().rotate(-flipBody * Math.PI * 0.9)); M.figure({ spec: 'kai', hip: air, ground: g, s: S, profile: true, lean: lerp(10, -150, flipBody), footL: [air[0] - 50, g - 30], footR: [air[0] - 40, g - 50], handL: k < 0.75 ? [air[0] - 10, air[1] - 150 * S] : undefined, handR: k < 0.75 ? [air[0] + 6, air[1] - 160 * S] : undefined, armL: [170, 10], armR: [170, 10], expr: 'determined' }); }
    else { M.celebrate('kai2', BX + 160, FY - 70, S, t, LAND + 0.2); confetti(t, LAND + 0.2, BX + 150, FY - 900, 300); spot(BX + 160, FY - 300, 300, 'rgba(57,255,20,0.25)'); }
    if (pole) line(pole, '#e9ecef', 6);
  });
  D.finish(t, { vignette: 0.55 });
  title(landed ? 'OVER IT.' : 'COMFORT ZONE?', landed ? GREEN : '#ffffff', 300, 84, landed ? GREEN : undefined);
});
