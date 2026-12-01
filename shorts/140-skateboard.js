// FALL, GET UP, LAND IT. Kai rolls toward the gap and jumps: falls. Again: falls. Third time he pops the board and lands it.
const K = require('../engine/kit'); const M = require('../engine/motion');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 0.8; const TRY = [0.2, 2.1, 4.0]; const GAP = 620;
const board = (x, y, rot) => at(x, y, 1, () => { card(-90, -10, 180, 16, '#e8590c', 8); circle(-60, 14, 13, '#f1f3f5'); circle(60, 14, 13, '#f1f3f5'); }, rot);
module.exports = makeShort(CUT, (t) => {
  dark(900); const i = TRY.filter((a) => t >= a).length - 1; const a = TRY[i]; const k = t - a; const last = i === 2; const landed = last && k > 1.25;
  camera({ x: 540, y: 1120, z: 1.0, shake: impact(t, TRY[0] + 1.25, 10) + impact(t, TRY[1] + 1.25, 10) + impact(t, TRY[2] + 1.25, 6), t }, () => {
    card(-200, FY, GAP - 60 + 200, 800, '#141823', 0); card(GAP + 120, FY, 900, 800, '#141823', 0); line([[-200, FY], [GAP - 60, FY]], 'rgba(255,255,255,0.18)', 4); line([[GAP + 120, FY], [1300, FY]], 'rgba(255,255,255,0.18)', 4); label('THE GAP', GAP + 30, FY + 80, 24, '#868e96', { spacing: 3 });
    // roll in, crouch, pop, air over the gap; the first two land short and tumble
    const x = Math.min(800, 100 + Math.min(k, 1.0) * 480 + (k > 1.0 ? (k - 1.0) * (last ? 360 : 120) : 0));
    const air = k > 0.75 && k < 1.25 ? Math.sin((k - 0.75) / 0.5 * Math.PI) * (last ? 180 : 110) : 0; const crouch = k > 0.55 && k < 0.75 ? Math.sin((k - 0.55) / 0.2 * Math.PI) * 50 : 0;
    const fell = !last && k > 1.25; const fk = prog(k, 1.25, 1.7);
    if (fell) { board(x + 60 + fk * 120, FY - 14 + fk * 300, fk * 3); M.figure({ spec: 'kai', hip: [x + fk * 40, FY - 60 + fk * 260], ground: FY + fk * 300, s: S, profile: true, lean: 70 + fk * 60, footL: [x - 90, FY - 40 + fk * 300], footR: [x - 70, FY - 70 + fk * 300], armL: [150, 20], armR: [120, 30], expr: 'shock' }); }
    else if (landed) { board(x, FY - 14, 0); M.celebrate('kai2', x, FY - 26, S, t, a + 1.35, { height: 50 }); confetti(t, a + 1.3, x, FY - 900, 300); spot(x, FY - 200, 280, 'rgba(57,255,20,0.25)'); }
    else { const by = FY - 14 - air; const tilt = k > 0.7 && k < 0.85 ? -0.4 * Math.sin((k - 0.7) / 0.15 * Math.PI) : 0; board(x, by, tilt); const g = by - 12;
      M.figure({ spec: 'kai', hip: [x - 4, g - (140 - crouch) * S], ground: g, s: S, profile: true, lean: 10 + crouch * 0.3, footL: [x - 50, g], footR: [x + 50, g], armL: [-40 - air * 0.2, 20], armR: [50 + air * 0.2, 20], expr: 'determined' }); }
  });
  K.at(540, 420, 1, () => pill(landed ? 'LANDED IT' : `TRY ${i + 1}`, 0, 0, 30, landed ? GREEN : '#ffffff', { border: landed ? GREEN : undefined }));
  title(landed ? 'GET UP. LAND IT.' : (i > 0 ? 'GET UP. AGAIN.' : 'GO FOR IT.'), landed ? GREEN : '#ffffff', 300, 74, landed ? GREEN : undefined);
});
