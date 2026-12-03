// LAY THE TRACK AS YOU GO. Kai's train, MY BUSINESS, rolls forward; there's no track ahead, so he runs out front and lays it, piece by piece.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1380; const S = 0.75; const PIECE = 150; const RATE = 0.85; const T0 = 0.5;
module.exports = makeShort(CUT, (t) => {
  SC.sky('#121a2e', '#2a2f45'); SC.stars(40, 7); const laid = Math.floor(Math.max(0, t - T0) / RATE) + 3; const trackEnd = 60 + laid * PIECE; const trainX = Math.min(trackEnd - 360, -200 + t * 120); const city = t > 5.6;
  const camX = Math.max(540, trackEnd - 230);
  camera({ x: camX, y: 1180, z: 1.12, t }, () => {
    SC.skyline(FY - 80, 1700, 2600, '#1b2236', 11, city ? 0.6 : 0.2); if (city) { spot(2100, FY - 300, 600, 'rgba(242,193,78,0.25)'); label('FREEDOM', 2050, FY - 620, 44, GOLD, { spacing: 6, glow: GOLD }); }
    card(-800, FY + 20, 4000, 1400, '#151922', 0);
    for (let i = 0; i < laid; i++) { const x = 60 + i * PIECE; for (let s2 = 0; s2 < 3; s2++) card(x + 14 + s2 * 48, FY + 10, 26, 22, '#6b4a2f', 3); } line([[-800, FY + 6], [trackEnd, FY + 6]], '#adb5bd', 6);
    // the train
    at(trainX, FY, 1, () => { card(0, -200, 300, 190, '#2f9e44', 16); card(220, -280, 80, 90, '#2f9e44', 8); card(30, -170, 90, 60, '#a5d8ff', 6); card(30, -280, 40, 80, '#495057', 4); label('MY BUSINESS', 150, -60, 22, '#ffffff', { spacing: 2 }); for (const wx of [60, 160, 260]) circle(wx, -8, 30, '#212529'); });
    for (let i = 0; i < 5; i++) { const k = ((t * 0.8 + i / 5) % 1); K.alpha(1 - k, () => circle(trainX + 50 - k * 40, FY - 300 - k * 160, 20 + k * 40, 'rgba(206,212,218,0.35)')); }
    // Kai: carries the next rail section, bends, drops it into place, walks ahead
    const ph = (Math.max(0, t - T0) % RATE) / RATE; const kx = trackEnd - 40 + (ph < 0.5 ? 0 : 0);
    if (city) M.celebrate('kai2', trackEnd - 20, FY, S, t, 5.6); else if (ph < 0.55) { const r = A.work('kai', kx - 20, FY, S, t, { crouch: Math.sin(ph / 0.55 * Math.PI) * 60, lean: Math.sin(ph / 0.55 * Math.PI) * 40, handR: [kx + 90, FY - 120 + Math.sin(ph / 0.55 * Math.PI) * 90], handL: [kx + 70, FY - 110 + Math.sin(ph / 0.55 * Math.PI) * 90], expr: 'determined' }); card(r.handR[0] - 60, r.handR[1] - 6, 150, 14, '#adb5bd', 4); }
    else A.work('kai', kx - 20, FY, S, t, { expr: 'determined', look: -0.5 });
  });
  K.at(540, 430, 1, () => pill(city ? 'ARRIVED' : `TRACK LAID: ${laid - 3}`, 0, 0, 30, city ? GOLD : '#ffffff', { border: city ? GOLD : undefined }));
  title(city ? 'YOU BUILT THE WAY.' : 'LAY THE TRACK AS YOU GO.', city ? GOLD : '#ffffff', 300, 60, city ? GOLD : undefined);
});
