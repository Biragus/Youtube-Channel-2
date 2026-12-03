// ONE PLANK AT A TIME (detailed). A river at dusk between Kai and the city. He carries planks from his pile, lays each one, and steps out onto it.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1300; const S = 0.74; const B0 = 300; const B1 = 820; const PW = 104; const NP = 5; const PER = 0.95; const T0 = 0.4; const DONE = T0 + NP * PER; const WORDS = ['SKILL', 'PRACTICE', 'PATIENCE', 'FEEDBACK', 'SHIPPING'];
function world(t) { const cx = K.ctx();
  D.grad(-300, -300, 1700, 1700, '#101a30', '#3a3355'); D.glow(900, 820, 300, 'rgba(255,200,150,0.25)');
  D.blurred(2, () => { for (let i = 0; i < 9; i++) { const x = 820 + i * 80; const h = 180 + rnd(i + 4) * 260; D.grad(x, FY - 40 - h, 70, h, '#2e3654', '#202740'); for (let r = 0; r < 7; r++) if (rnd(i * 13 + r) > 0.5) card(x + 12 + (r % 2) * 26, FY - 20 - h + r * 34, 10, 14, 'rgba(255,214,140,0.6)', 2); } });
  D.grad(-300, FY - 10, B0 + 300, 700, '#2b3a26', '#141c12'); D.grad(B1, FY - 10, 900, 700, '#2b3a26', '#141c12'); for (let i = 0; i < 30; i++) { const x = i < 12 ? -280 + i * 50 : B1 + (i - 12) * 40; line([[x, FY - 10], [x + 6, FY - 30 - rnd(i) * 16]], '#3f5434', 3); }
  cx.fillStyle = '#1b3350'; cx.beginPath(); cx.moveTo(B0, FY + 30); for (let x = B0; x <= B1; x += 10) cx.lineTo(x, FY + 30 + Math.sin(x / 30 + t * 3) * 5); cx.lineTo(B1, 2400); cx.lineTo(B0, 2400); cx.closePath(); cx.fill();
  for (let i = 0; i < 18; i++) { const x = B0 + ((rnd(i) * 520 - t * 90) % 520 + 520) % 520; const y = FY + 60 + rnd(i + 5) * 300; line([[x, y], [x + 30, y]], 'rgba(200,220,255,0.25)', 3); }
  for (let i = 0; i < 4; i++) D.grad(B0 + 20 + i * 130, FY + 30, 14, 500, '#3a2a20', '#1a120d', 4); }
const plank = (x, y, w, rot = 0) => at(x, y, 1, () => { D.grad(-w / 2, -10, w, 20, '#d9b38c', '#9c7a52', 3); for (let k = 0; k < 3; k++) line([[-w / 2 + 6, -4 + k * 5], [w / 2 - 6, -4 + k * 5]], 'rgba(90,60,30,0.35)', 1.5); circle(-w / 2 + 8, 0, 2.5, '#5c3d24'); circle(w / 2 - 8, 0, 2.5, '#5c3d24'); }, rot);
module.exports = makeShort(CUT, (t) => {
  const v = Math.max(0, (t - T0) / PER); const n = Math.min(NP, Math.floor(v)); const ph = n >= NP ? 1 : v - n; const crossed = t > DONE + 0.6;
  camera({ x: 600, y: 1190, z: 1.22, t }, () => {
    world(t); D.mono('#26324f', 0.28);
    for (let i = 0; i < NP - n - (ph < 0.3 ? 0 : 1); i++) plank(160, FY - 14 - i * 20, PW + 20, 0.02 * (i % 2 ? 1 : -1));
    for (let i = 0; i < n; i++) { plank(B0 + i * PW + PW / 2, FY + 2, PW - 4); label(WORDS[i], B0 + i * PW + PW / 2, FY + 34, 13, '#f1f3f5', { spacing: 1 }); }
    // the bridge edge moves smoothly; Kai walks back to the pile, picks up a plank, walks out, kneels, lays it
    const edge = B0 + n * PW;
    if (crossed) M.celebrate('kai2', B1 + 30, FY, S, t, DONE + 0.6);
    else if (n >= NP) { const k = M.smooth(prog(t, DONE, DONE + 0.6)); M.figure({ spec: 'kai', ...M.gait(edge - 50, k * (B1 + 30 - edge + 50), FY, S, 'walk', { profile: true }), expr: 'happy' }); }
    else { const pile = 220; const from = Math.max(pile, edge - 50);
      if (ph < 0.25) { const k = M.smooth(ph / 0.25); const x = lerp(from, pile, k); if (k < 1 && from > pile) M.figure({ spec: 'kai', ...M.gait(from, from - x, FY, S, 'walk', { profile: true, flip: true }), expr: 'determined' }); else A.work('kai', pile, FY, S, t, { flip: true, crouch: 50, lean: 30, expr: 'determined' }); }
      else if (ph < 0.6) { const k = M.smooth((ph - 0.25) / 0.35); const x = lerp(pile, edge - 50, k); const p = M.gait(pile, x - pile, FY, S, 'walk', { profile: true }); const r = M.figure({ spec: 'kai', ...p, handR: [p.hip[0] + 40, p.hip[1] - 60], handL: [p.hip[0] + 20, p.hip[1] - 50], expr: 'determined' }); plank(r.handR[0] + 10, r.handR[1] - 10, PW - 4); }
      else { const k = Math.sin(((ph - 0.6) / 0.4) * Math.PI); const placed = ph > 0.8; const r = A.work('kai', edge - 50, FY, S, t, { crouch: k * 60, lean: k * 44, handR: [edge + 30 + k * 20, FY - 120 + k * 110], handL: [edge + 10 + k * 20, FY - 110 + k * 110], expr: 'determined' }); if (!placed) plank(r.handR[0] + 10, r.handR[1] - 4, PW - 4); else plank(edge + PW / 2, FY + 2 - (1 - M.smooth((ph - 0.8) / 0.2)) * 20, PW - 4); } }
    if (crossed) confetti(t, DONE + 0.6, 820, 720, 300);
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(crossed ? 'CROSSED' : `PLANKS: ${n} / ${NP}`, 0, 0, 30, crossed ? GREEN : '#ffffff', { border: crossed ? GREEN : undefined }));
  title(crossed ? 'BUILT YOUR WAY OVER.' : 'ONE PLANK AT A TIME.', crossed ? GREEN : '#ffffff', 300, 66, crossed ? GREEN : undefined);
});
