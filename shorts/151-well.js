// HAND OVER HAND. Kai hauls a rope up out of a deep well, hand over hand. Cutaway: the bucket climbs the shaft. It comes up full of gold.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, pill, confetti, spot, coin } = require('./lib');
const CUT = 6.8; const FY = 1000; const S = 0.85; const WX = 640; const DONE = 5.0; const DEPTH = 500;
module.exports = makeShort(CUT, (t) => {
 const k = prog(t, 0.3, DONE); const by = FY + DEPTH - k * (DEPTH + 40) + Math.sin(t * 8) * 4 * (1 - k); const up = t > DONE;
  camera({ x: 560, y: lerp(1120, 1020, M.smooth(k)), z: 1.0, t }, () => {
    BD.country(t, FY); D.mono('#24304a', 0.3);
    card(-200, FY, 1500, 1200, '#2a2018', 0); line([[-200, FY], [1300, FY]], '#5c4433', 6); card(WX - 70, FY, 140, DEPTH + 120, '#0d0a08', 0); line([[WX - 70, FY], [WX - 70, FY + DEPTH + 120]], '#5c4433', 6); line([[WX + 70, FY], [WX + 70, FY + DEPTH + 120]], '#5c4433', 6);
    card(WX - 100, FY - 90, 30, 90, '#6b4a2f', 4); card(WX + 70, FY - 90, 30, 90, '#6b4a2f', 4); line([[WX - 110, FY - 300], [WX + 110, FY - 300]], '#6b4a2f', 12); line([[WX - 90, FY - 90], [WX - 90, FY - 300]], '#6b4a2f', 10); line([[WX + 90, FY - 90], [WX + 90, FY - 300]], '#6b4a2f', 10); circle(WX, FY - 300, 22, '#495057');
    // the bucket
    at(WX, by, 1, () => { card(-44, -50, 88, 70, '#8a5a3c', 8, '#5c3d24', 3); for (let i = 0; i < 3; i++) coin(-24 + i * 24, -54, 14, t * 4 + i); }); line([[WX, FY - 278], [WX, by - 50]], '#ced4da', 4);
    if (up) { spot(WX, FY - 100, 300, 'rgba(242,193,78,0.4)'); for (let i = 0; i < 6; i++) coin(WX - 60 + i * 24, FY - 140 - Math.abs(Math.sin(t * 4 + i)) * 40, 18, t * 5 + i); M.celebrate('kai2', 360, FY, S, t, DONE + 0.1); confetti(t, DONE, WX, FY - 800, 300); }
    else { // hand over hand: one hand reaches up the rope while the other pulls down, then they swap
      const ph = (t * 1.6) % 1; const a = ph < 0.5 ? M.smooth(ph * 2) : 1 - M.smooth((ph - 0.5) * 2); const rx = WX - 120;
      const hi = FY - 300 + 40; const lo = FY - 120; const hR = [rx, lerp(hi, lo, a)]; const hL = [rx + 6, lerp(lo, hi, a)];
      const r = A.pull('kai', 445, FY, S, t, { lean: -18 - a * 4, hands: [hL, hR], expr: 'determined' }); line([[WX - 22, FY - 300], [rx, FY - 300 + 40], [rx, FY - 60], [rx - 60, FY - 10]], '#ced4da', 4); }
  });
  K.at(540, 430, 1, () => pill(up ? 'WORTH IT' : `${Math.round((1 - k) * 60)} M TO GO`, 0, 0, 30, up ? GOLD : '#ffffff', { border: up ? GOLD : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(up ? 'IT WAS ALWAYS DOWN THERE.' : 'HAND OVER HAND.', up ? GOLD : '#ffffff', 300, up ? 58 : 76, up ? GOLD : undefined);
});
