// REPAINT IT. A grey wall labelled AVERAGE. Kai rolls paint up and down, stroke by stroke, until the wall glows and the word is gone.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 0.95; const WL = 420; const WR = 900; const WT = 760; const DONE = 5.2; const STRIPE = 60;
module.exports = makeShort(CUT, (t) => {
  dark(900); const c = K.ctx(); const k = prog(t, 0.3, DONE); const col = Math.floor(k * (WR - WL) / STRIPE); const ph = ((t - 0.3) * 2.2) % 1; const done = t > DONE;
  camera({ x: 600, y: 1140, z: 1.02, t }, () => {
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    card(WL, WT, WR - WL, FY - WT, '#495057', 6); if (!done) label('AVERAGE', (WL + WR) / 2, (WT + FY) / 2, 54, '#6c757d', { spacing: 10 });
    c.save(); c.beginPath(); c.rect(WL, WT, WR - WL, FY - WT); c.clip();
    const painted = Math.min(WR, WL + col * STRIPE); card(WL, WT, painted - WL, FY - WT, '#2f9e44', 0);
    const ry = lerp(FY - 40, WT + 40, ph < 0.5 ? ph * 2 : 2 - ph * 2); if (!done) card(painted, ry, STRIPE, FY - ry, '#2f9e44', 0);
    if (done) { card(WL, WT, WR - WL, FY - WT, '#2f9e44', 0); label('YOURS', (WL + WR) / 2, (WT + FY) / 2, 60, '#d3f9d8', { spacing: 10 }); }
    c.restore(); if (done) spot((WL + WR) / 2, (WT + FY) / 2, 400, 'rgba(57,255,20,0.3)');
    // roller on a pole: both hands on the handle, arms pushing it up the wall and pulling it down
    const rx = painted + STRIPE / 2; const kx = Math.max(250, rx - 190);
    if (done) { M.celebrate('kai2', 260, FY, S, t, DONE + 0.1); confetti(t, DONE, 660, 600, 400); }
    else { const hy = lerp(FY - 230, FY - 360, ph < 0.5 ? ph * 2 : 2 - ph * 2); const r = A.work('kai', kx, FY, S, t, { lean: 10, crouch: ph < 0.5 ? 0 : 10, handR: [kx + 90, hy], handL: [kx + 70, hy + 40], expr: 'determined' }); line([[kx + 60, hy + 60], [rx, ry]], '#adb5bd', 7); at(rx, ry, 1, () => { card(-12, -34, 24, 68, '#51cf66', 8); }); }
  });
  title(done ? 'MAKE IT YOURS.' : 'PAINT OVER AVERAGE.', done ? GREEN : '#ffffff', 300, 72, done ? GREEN : undefined);
});
