// BUILD HIGHER. Kai builds a sandcastle; a wave washes it away. Again; gone. He moves up the beach and builds where the water can't reach.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const S = 0.8; const W1 = 1.7; const W2 = 3.4; const HIGHER = 3.9;
const beach = (x) => 1500 - x * 0.18; // the sand rises to the right, away from the water
module.exports = makeShort(CUT, (t) => {
  dark(800); const c = K.ctx(); const stage = t < W1 ? 0 : (t < W2 ? 1 : 2); const t0 = [0.2, W1 + 0.2, HIGHER][stage]; const end = [W1, W2, CUT][stage];
  const cx = stage < 2 ? 380 : 760; const g = beach(cx); const grow = Math.min(1, prog(t, t0 + 0.2, Math.min(end - 0.2, t0 + 1.6)));
  camera({ x: 560, y: 1150, z: 1.0, t }, () => {
    c.fillStyle = '#c9a77a'; c.beginPath(); c.moveTo(-200, beach(-200)); c.lineTo(1300, beach(1300)); c.lineTo(1300, 2200); c.lineTo(-200, 2200); c.closePath(); c.fill();
    // waves: they reach up the sand at the wave times, never past x 560
    const reach = (a) => Math.sin(prog(t, a - 0.5, a + 0.6) * Math.PI); const wv = Math.max(reach(W1), reach(W2), 0.25 + Math.sin(t * 2) * 0.08);
    c.fillStyle = 'rgba(77,171,247,0.85)'; c.beginPath(); c.moveTo(-200, beach(-200) - 30); c.lineTo(-200 + wv * 760, beach(-200 + wv * 760) - 10); c.lineTo(-200 + wv * 760, 2200); c.lineTo(-200, 2200); c.closePath(); c.fill();
    line([[-200 + wv * 760, beach(-200 + wv * 760) - 12], [-200 + wv * 760 - 60, beach(-200 + wv * 760 - 60) - 6]], '#ffffff', 6);
    // the castle: towers rise as he builds; a washed one slumps
    const castle = (x, k, gone) => { if (k <= 0) return; const gy = beach(x); const h = gone ? (1 - gone) * k : k; c.fillStyle = '#e0c391'; card(x - 70, gy - 90 * h, 140, 90 * h, '#e0c391', 6); card(x - 70, gy - 150 * h, 36, 60 * h, '#e0c391', 4); card(x + 34, gy - 150 * h, 36, 60 * h, '#e0c391', 4); card(x - 22, gy - 190 * h, 44, 100 * h, '#e0c391', 4); if (k > 0.95 && !gone) line([[x, gy - 190], [x, gy - 240]], '#adb5bd', 4); };
    if (stage === 1) castle(380, 1, 1); if (stage === 2) castle(380, 1, 1);
    const washing = stage < 2 && t > end - 0.5 ? prog(t, end - 0.5, end) : 0; castle(cx, grow, washing);
    if (stage === 2 && grow >= 1) { at(cx, beach(cx) - 260, 1, () => { K.ctx().fillStyle = GREEN; K.ctx().beginPath(); K.ctx().moveTo(0, 0); K.ctx().lineTo(60, 14 + Math.sin(t * 7) * 6); K.ctx().lineTo(0, 30); K.ctx().fill(); }); spot(cx, g - 150, 260, 'rgba(57,255,20,0.2)'); }
    // Kai kneels beside it and pats sand into shape; walks up the beach for the third
    const kx = cx - 150; const walking = stage === 2 && t < HIGHER + 0.0; 
    if (stage === 2 && t < t0 + 0.2) M.figure({ spec: 'kai', ...M.onGround(M.gait(380 - 150, (t - W2) / (HIGHER - W2 + 0.2) * 380, 0, S, 'walk', { profile: true }), beach), expr: 'determined' });
    else if (stage === 2 && grow >= 1 && t > t0 + 1.9) { M.celebrate('kai2', kx, beach(kx), S, t, t0 + 1.9); confetti(t, t0 + 1.9, cx, g - 700, 300); }
    else { const pat = Math.abs(Math.sin(t * 7)); A.work('kai', kx, beach(kx), S, t, { crouch: 55, lean: 30, handR: [cx - 70, beach(cx) - 30 - 140 * grow * 0.6 - pat * 20], handL: [cx - 74, beach(cx) - 10 - pat * 10], expr: washing ? 'shock' : 'determined' }); }
  });
  K.at(540, 430, 1, () => pill(['TRY 1', 'TRY 2', 'HIGHER GROUND'][stage], 0, 0, 30, stage === 2 ? GREEN : '#ffffff', { border: stage === 2 ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(stage === 2 ? 'BUILD WHERE IT LASTS.' : 'IT WASHED AWAY.', stage === 2 ? GREEN : '#ffffff', 300, 64, stage === 2 ? GREEN : undefined);
});
