// KEEP KNOCKING (detailed). A row of houses at night. Kai knocks: a curtain twitches, a light goes off, nothing. The last door opens and light spills out.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1360; const S = 0.76; const HX = [420, 800, 1180, 1560]; const STOP = 1.45; const WALK = 0.45;
function houseD(x, j, t) { const w = 300; const h = 300; const c = ['#3a3250', '#2e3a4a', '#3a3a30', '#33283a'][j];
  D.shadow(x, FY + 4, 200, 0.5); D.bricks(x - w / 2, FY - h, w, h, [80 + j * 6, 60, 70 - j * 4], j + 11); const cx = K.ctx(); cx.fillStyle = '#2a1e1a'; cx.beginPath(); cx.moveTo(x - w / 2 - 26, FY - h); cx.lineTo(x, FY - h - 140); cx.lineTo(x + w / 2 + 26, FY - h); cx.closePath(); cx.fill(); for (let i = 0; i < 6; i++) line([[x - w / 2 - 20 + i * 12, FY - h - 4 - i * 22], [x + w / 2 + 20 - i * 12, FY - h - 4 - i * 22]], 'rgba(0,0,0,0.3)', 3);
  D.grad(x + 70, FY - h - 120, 40, 80, '#4a3a34', '#2a1e1a', 3); D.win(x - 120, FY - h + 50, 70, 80, true); D.win(x + 50, FY - h + 50, 70, 80, j !== 2); D.grad(x - 50, FY - 22, 100, 22, '#5a5f6b', '#3a3f4b', 3); }
module.exports = makeShort(CUT, (t) => {
  const i = Math.min(3, Math.floor(t / STOP)); const k = t - i * STOP; const yes = i === 3 && k > 0.8; const open = i === 3 ? M.smooth(prog(k, 0.6, 1.0)) : 0;
  const walkK = i < 3 && k > STOP - WALK ? M.smooth((k - (STOP - WALK)) / WALK) : 0; const kx = lerp(HX[i] - 120, (HX[i + 1] ?? HX[i]) - 120, walkK); const camX = Math.min(1460, Math.max(400, kx + 120));
  camera({ x: camX, y: 1180, z: 1.3, t }, () => {
    const cx = K.ctx(); D.grad(-300, -300, 2400, 1700, '#0e1426', '#2a2b48'); for (let q = 0; q < 50; q++) circle(rnd(q) * 2000 - 300, rnd(q + 9) * 700 + 100, 1.5, 'rgba(255,255,255,0.4)');
    D.grad(-300, FY, 2400, 80, '#3a3f4b', '#2b2f3a'); for (let q = 0; q < 40; q++) line([[-300 + q * 60, FY], [-306 + q * 60, FY + 80]], 'rgba(0,0,0,0.3)', 2); D.grad(-300, FY + 80, 2400, 700, '#14171e', '#08090c');
    HX.forEach((x, j) => { houseD(x, j, t); for (const lx of [x + 190]) { D.cone(lx, FY - 320, 200, 320, 'rgba(255,214,140,0.1)'); D.grad(lx - 4, FY - 330, 8, 330, '#4a4f5e', '#2b2f3a'); circle(lx, FY - 334, 10, '#fff4d6'); } });
    D.mono('#27304d', 0.34);
    // doors (focused items): closed, a light switching off at #2, the last swinging open with warm light
    HX.forEach((x, j) => { const o = j === 3 ? open : 0; D.grad(x - 36, FY - 140, 72, 140, '#1a1d24', '#111318', 4); D.glow(x, FY - 70, 160 * o, 'rgba(255,214,140,0.6)'); if (o > 0) D.grad(x - 34, FY - 138, 68 * o, 136, '#ffe3a1', '#f0a84a', 2);
      cx.save(); cx.translate(x - 36, FY - 140); cx.scale(1 - o * 0.8, 1); D.grad(0, 0, 72, 140, j === 3 ? '#8a3a2e' : '#6b4a2f', j === 3 ? '#5a2620' : '#3b2a20', 4); line([[10, 14], [62, 14]], 'rgba(0,0,0,0.25)', 3); line([[10, 70], [62, 70]], 'rgba(0,0,0,0.25)', 3); circle(58, 76, 5, '#f2c14e'); cx.restore(); });
    if (yes) { A.work({ hair: { type: 'bun', color: '#2b2b33' }, top: { type: 'hoodie', color: '#2f9e44' }, pants: '#3b4252', shoes: '#e5e5e5' }, HX[3] + 4, FY, S, t, { flip: true, handR: [HX[3] - 60, FY - 180], expr: 'happy' }); }
    if (yes) M.celebrate('kai2', HX[3] - 120, FY, S, t, 3 * STOP + 0.9);
    else if (walkK > 0 && walkK < 1) M.figure({ spec: 'kai', ...M.gait(HX[i] - 120, kx - (HX[i] - 120), FY, S, 'walk', { profile: true }), expr: 'determined' });
    else { const knock = k > 0.1 && k < 0.55 ? Math.abs(Math.sin((k - 0.1) * 28)) : 0; A.work('kai', kx, FY, S, t, { handR: [HX[i] - 40 - knock * 16, FY - 110], expr: k > 0.6 && i < 3 ? 'sad' : 'hopeful' }); }
    if (yes) confetti(t, 3 * STOP + 1.0, HX[3], 820, 300);
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(yes ? 'YES' : `DOOR ${i + 1}`, 0, 0, 30, yes ? GREEN : '#ffffff', { border: yes ? GREEN : undefined }));
  title(yes ? 'ONE YES IS ENOUGH.' : 'KEEP KNOCKING.', yes ? GREEN : '#ffffff', 300, 74, yes ? GREEN : undefined);
});
