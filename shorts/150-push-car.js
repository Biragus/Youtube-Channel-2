// MOMENTUM. The car labelled MY BUSINESS won't start. Kai pushes: slow, slower, then it rolls, the engine coughs, and it drives.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 0.9; const START = 3.9; const C0 = 360;
module.exports = makeShort(CUT, (t) => {
  const roll = t < START ? (t ** 2) * 14 : 213 + (t - START) * 120 + (t - START) ** 2 * 320; const cx = C0 + roll; const running = t > START;
  camera({ x: Math.min(cx + 60, 900), y: 1120, z: 1.0, shake: running && t < START + 0.6 ? Math.sin(t * 60) * 4 : 0, t }, () => {
    BD.country(t, FY); D.mono('#24304a', 0.3);
    line([[-400, FY], [3000, FY]], 'rgba(255,255,255,0.15)', 4); for (let i = 0; i < 30; i++) line([[i * 160 - 400, FY + 50], [i * 160 - 320, FY + 50]], 'rgba(255,255,255,0.08)', 4);
    at(cx, FY, 1, () => { const c = K.ctx(); c.fillStyle = '#5c6f8a'; c.beginPath(); c.roundRect(-10, -150, 380, 110, 26); c.fill(); c.beginPath(); c.roundRect(70, -230, 210, 90, 30); c.fill(); card(90, -215, 80, 60, '#a5d8ff', 10); card(180, -215, 80, 60, '#a5d8ff', 10); for (const wx of [60, 290]) { circle(wx, -38, 40, '#212529'); at(wx, -38, 1, () => line([[0, -24], [0, 24]], '#868e96', 6), roll / 40); } if (cx < 640) label('MY BUSINESS', 180, -95, 20, '#ffffff', { spacing: 2 }); });
    if (running) for (let i = 0; i < 6; i++) { const k = ((t * 1.6 + i / 6) % 1); K.alpha(1 - k, () => circle(cx - 30 - k * 140, FY - 60 - k * 40, 14 + k * 30, 'rgba(173,181,189,0.5)')); }
    // pushing from behind, hands on the back of the car; once it fires he stops and watches it go
    if (!running) A.push('kai', cx - 120, FY, S, t, { lean: 36, hands: [[cx - 6, FY - 140], [cx - 4, FY - 112]], dist: roll + t * 40, expr: 'determined' });
    else if (t < START + 0.7) A.push('kai', C0 + 213 - 120 + (t - START) * 60, FY, S, t, { lean: lerp(36, 4, prog(t, START, START + 0.7)), hands: [[C0 + 213 + 40, FY - 160], [C0 + 213 + 40, FY - 140]], dist: 0, expr: 'happy' });
    else { M.celebrate('kai2', C0 + 213 - 60, FY, S, t, START + 0.7); confetti(t, START + 0.7, C0 + 200, FY - 800, 300); }
  });
  K.at(540, 430, 1, () => pill(running ? 'IT STARTED' : `${Math.round(roll / 10)} KM/H`, 0, 0, 30, running ? GREEN : '#ffffff', { border: running ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(running ? 'MOMENTUM.' : 'THE FIRST PUSH IS THE HARDEST.', running ? GREEN : '#ffffff', 300, running ? 90 : 52, running ? GREEN : undefined);
});
