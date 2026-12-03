// LAY THE TRACK AS YOU GO (detailed). Kai's little engine, MY BUSINESS, rolls on; there's no track ahead, so he carries each rail and lays it just in time.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1380; const S = 0.78; const PIECE = 160; const RATE = 0.95; const T0 = 0.3; const END = 6.0;
function land(t, camX) { const cx = K.ctx();
  D.grad(camX - 900, -300, 1800, 1700, '#0d1424', '#2b2a48'); circle(camX + 250, 680, 40, '#e9e4d0'); D.glow(camX + 250, 680, 140, 'rgba(255,240,210,0.25)');
  D.blurred(3, () => { cx.fillStyle = '#252d48'; cx.beginPath(); cx.moveTo(camX * 0.4 - 900, 1100); for (let x = -900; x < 2400; x += 80) cx.lineTo(camX * 0.4 + x, 980 - Math.abs(Math.sin(x / 300)) * 200); cx.lineTo(camX + 900, 1400); cx.lineTo(camX - 900, 1400); cx.closePath(); cx.fill(); });
  for (let i = 0; i < 14; i++) { const x = camX * 0.75 - 700 + i * 160; const h = 110 + rnd(i) * 80; cx.fillStyle = '#1b2236'; cx.beginPath(); cx.moveTo(x, FY - 20); cx.lineTo(x + 40, FY - 20 - h); cx.lineTo(x + 80, FY - 20); cx.closePath(); cx.fill(); }
  D.grad(camX - 900, FY - 20, 1800, 700, '#262b23', '#121510'); for (let i = 0; i < 60; i++) { const x = Math.floor(camX / 40) * 40 - 900 + i * 32; line([[x, FY - 20], [x + 4, FY - 34 - rnd(i) * 12]], '#3a4230', 3); }
  D.grad(camX - 900, FY + 30, 1800, 40, '#3a352c', '#24211b'); }
function engine(x, t) { const cx = K.ctx(); D.shadow(x + 150, FY + 6, 200, 0.5); at(x, FY, 1, () => {
  D.grad(10, -210, 260, 170, '#2f9e44', '#1e6e30', 22); D.grad(200, -300, 90, 110, '#2f9e44', '#1e6e30', 10); D.grad(190, -318, 110, 22, '#145524', '#0e3d1a', 6); D.grad(30, -186, 110, 70, '#cfe8ff', '#7ea8cf', 10); line([[38, -180], [70, -130]], 'rgba(255,255,255,0.5)', 5);
  D.grad(40, -300, 46, 96, '#3a3f4b', '#23262e', 6); D.grad(30, -312, 66, 18, '#4a4f5e', '#2b2f3a', 6); card(0, -50, 300, 18, '#145524', 6); D.glow(-6, -110, 70, 'rgba(255,240,200,0.6)'); circle(-4, -110, 14, '#fff4d6');
  K.T('MY BUSINESS', 150, -86, 22, '#e6fcf5', { spacing: 2 }); for (const wx of [60, 150, 240]) { circle(wx, -14, 30, '#1a1d24'); circle(wx, -14, 20, '#495057'); at(wx, -14, 1, () => line([[0, 0], [16, 0]], '#adb5bd', 5), t * 6); } line([[60, -14], [240, -14]], '#868e96', 6); });
  for (let i = 0; i < 6; i++) { const k = ((t * 0.9 + i / 6) % 1); K.alpha((1 - k) * 0.7, () => D.glow(x + 64 - k * 60, FY - 330 - k * 220, 30 + k * 50, 'rgba(225,230,240,0.5)')); } }
module.exports = makeShort(CUT, (t) => {
  const done = t > END; const lv = Math.max(0, t - T0) / RATE; const laid = Math.min(6, Math.floor(lv)) + 3; const ph = done ? 0 : lv - Math.floor(lv); const trackEnd = -40 + laid * PIECE;
  const trainX = Math.min(trackEnd - 420, -320 + t * 125); const camX = Math.max(560, -40 + (Math.min(6, lv) + 3) * PIECE - 170);
  camera({ x: camX, y: 1170, z: 1.12, t }, () => {
    land(t, camX); D.mono('#252f4c', 0.42);
    for (let i = 0; i < laid; i++) { const x = -40 + i * PIECE; for (let s2 = 0; s2 < 4; s2++) D.grad(x + 10 + s2 * 38, FY + 18, 24, 22, '#8a5a3c', '#5c3d24', 3); D.grad(x, FY + 8, PIECE, 10, '#ced4da', '#868e96', 3); }
    engine(trainX, t);
    // Kai: picks up the next rail behind him, carries it forward, kneels and sets it down, steps on
    const kx = trackEnd + 10 + (!done && laid < 9 && ph > 0.85 ? M.smooth((ph - 0.85) / 0.15) * PIECE : 0);
    if (done) M.celebrate('kai2', trackEnd + 10, FY, S, t, END);
    else { const lift = ph < 0.3 ? M.smooth(ph / 0.3) : (ph < 0.7 ? 1 : 1 - M.smooth((ph - 0.7) / 0.3)); const kneel = ph > 0.55 && ph < 0.9 ? Math.sin((ph - 0.55) / 0.35 * Math.PI) : 0;
      const r = A.work(t > 4.6 ? 'kai2' : 'kai', kx - 30, FY, S, t, { crouch: kneel * 60, lean: kneel * 40 + 6, handR: [kx + 50 + kneel * 60, FY - 150 + kneel * 140], handL: [kx + 20 + kneel * 60, FY - 140 + kneel * 140], expr: 'determined' });
      if (ph > 0.05 && ph < 0.88) D.grad(r.handR[0] - 70, r.handR[1] - 6, PIECE, 12, '#ced4da', '#868e96', 3); }
    if (done) confetti(t, END, trackEnd - 40, 760, 400);
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(done ? 'NO TRACK? BUILD IT.' : `RAILS: ${laid - 3}`, 0, 0, 30, done ? GREEN : '#ffffff', { border: done ? GREEN : undefined }));
  title('LAY THE TRACK AS YOU GO.', done ? GREEN : '#ffffff', 300, 62, done ? GREEN : undefined);
});
