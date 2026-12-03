// KEEP KNOCKING. A street of houses. Kai knocks: NO. Next door: NO. Next: no answer. The last door opens: YES.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, GOLD, RED, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1360; const S = 0.72; const HX = [260, 640, 1020, 1400]; const STOP = 1.45; const ANS = ['NO.', 'NOT INTERESTED.', '...', 'YES!'];
module.exports = makeShort(CUT, (t) => {
  SC.sky('#101627', '#232b40'); SC.stars(30, 9); const i = Math.min(3, Math.floor(t / STOP)); const k = t - i * STOP; const yes = i === 3 && k > 0.8;
  const kx = HX[i] - 110 + (k > 1.05 && i < 3 ? (k - 1.05) / (STOP - 1.05) * (HX[i + 1] - HX[i]) : 0); const camX = Math.max(540, kx + 140);
  camera({ x: Math.min(camX, 1160), y: 1210, z: 1.18, t }, () => {
    SC.street(FY); HX.forEach((x, j) => { const open = j === 3 && yes; SC.house(x, FY, 230, 230, ['#2b3142', '#33293a', '#28343a', '#2f2b24'][j], '#3b2a20', { door: open ? '#ffe8a3' : '#5c3d24', win: j === 3 && yes ? '#ffe8a3' : (j === 2 ? '#1a1e28' : '#ffd43b') });
      if (j < i || (j === i && k > 0.55 && j < 3)) { const sx = (x - Math.min(camX, 1160)) * 1.18 + 540; if (sx < 860) label(ANS[j], x, FY - 400, j === 2 ? 34 : 26, j === 2 ? '#868e96' : '#ff8787', { spacing: 2 }); } });
    if (yes) { spot(HX[3], FY - 120, 300, 'rgba(255,232,163,0.4)'); label('YES!', HX[3], FY - 420, 48, GREEN, { spacing: 4, glow: GREEN }); A.work({ hair: { type: 'bun', color: '#2b2b33' }, top: { type: 'tee', color: '#2f9e44' }, pants: '#3b4252', shoes: '#e5e5e5' }, HX[3] + 6, FY, S, t, { flip: true, armR: [70, -30], expr: 'happy' }); }
    // walk up, knock (fist taps the door twice), wait, walk to the next house
    if (yes) M.celebrate('kai2', HX[3] - 120, FY, S, t, i * STOP + 1.0);
    else if (k < 0.15 || k > 1.05) M.walk('kai', kx, FY, S, { expr: 'determined' });
    else { const knock = k < 0.5 ? Math.abs(Math.sin(k * 30)) : 0; A.work('kai', kx, FY, S, t, { handR: [HX[i] - 34 - knock * 14, FY - 120], expr: k > 0.55 && i < 3 ? 'sad' : 'hopeful' }); }
  });
  K.at(540, 430, 1, () => pill(`DOOR ${i + 1}`, 0, 0, 30, yes ? GREEN : '#ffffff', { border: yes ? GREEN : undefined }));
  title(yes ? 'ONE YES IS ENOUGH.' : 'KEEP KNOCKING.', yes ? GREEN : '#ffffff', 300, 74, yes ? GREEN : undefined);
});
