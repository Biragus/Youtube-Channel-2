// OVER THE BAR. A bar labelled COMFORT ZONE. Kai sprints, plants the pole, rides it up, turns over the bar and drops onto the mat.
// One continuous motion: the hip follows a smooth path, the body rotates steadily, the pole bends and straightens.
const K = require('../engine/kit'); const M = require('../engine/motion'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, line } = K;
const { label, makeShort, title, camera, impact, confetti } = require('./lib');
const FY = 1420; const S = 0.75; const X0 = 40; const RUN = 0.3; const PLANT = 2.2; const LAND = 3.5; const UP = 3.9; const PX = 640; const BX = 800; const BH = FY - 520; const MAT = [BX - 30, BX + 330];
const CUT = UP + 1.1;
const DEG = Math.PI / 180;
const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
// speed builds over the run-up; position at the plant is fixed
const runD = (t) => { const T = PLANT - RUN; const u = Math.max(0, Math.min(1, (t - RUN) / T)); return (PX - 150 - X0) * (0.55 * u * u + 0.45 * u * u * u); };
// the vault: k 0..1 from the plant to landing on the mat
function vault(k) {
  const P0 = [PX - 150, FY - 140 * S]; const P1 = [PX - 60, FY - 420]; const P2 = [BX + 10, BH - 150]; const P3 = [BX + 150, FY - 110];
  const b = (u) => { const a = 1 - u; return [a * a * a * P0[0] + 3 * a * a * u * P1[0] + 3 * a * u * u * P2[0] + u * u * u * P3[0], a * a * a * P0[1] + 3 * a * a * u * P1[1] + 3 * a * u * u * P2[1] + u * u * u * P3[1]]; };
  const u = M.smoother(k * 0.92 + 0.08 * k * k); const hip = b(u);
  const lean = k < 0.55 ? lerp(12, -40, M.smooth(k / 0.55)) : lerp(-40, -95, M.smooth((k - 0.55) / 0.45)); // leans back, then lies back over the bar onto the mat
  const tuck = Math.sin(Math.min(1, k / 0.6) * Math.PI); // knees come up as he rides the pole
  const L = lean * DEG; const footA = [hip[0], hip[1]]; const legDir = rot([0, 1], L * 0.6 - tuck * 0.9);
  const footL = [footA[0] + legDir[0] * (150 - tuck * 50) * S, footA[1] + legDir[1] * (150 - tuck * 50) * S]; const footR = [footL[0] + 18, footL[1] - 10];
  const grip = k < 0.6; const sh = [hip[0] + Math.sin(L) * 134 * S, hip[1] - Math.cos(L) * 134 * S];
  return { hip, lean, footL, footR, grip, sh };
}
module.exports = makeShort(CUT, (t) => {
  const landed = t > LAND; const k = prog(t, PLANT, LAND);
  camera({ x: lerp(500, 690, M.smooth(prog(t, 0.5, PLANT + 0.4))), y: lerp(1170, 1060, M.smooth(prog(t, PLANT - 0.4, PLANT + 0.7))), z: lerp(1.02, 0.95, M.smooth(prog(t, PLANT - 0.4, PLANT + 0.7))), shake: impact(t, LAND, 10), t }, () => {
    BD.track(t, FY); D.mono('#26304a', 0.3);
    at(MAT[0], FY, 1, () => D.P.mat(MAT[1] - MAT[0], 80));
    const barDrop = 0; for (const sx of [BX - 20, BX + 60]) { D.hgrad(sx - 6, BH - 40, 12, FY - BH + 40, '#e9ecef', '#868e96', 4); D.grad(sx - 16, FY - 10, 32, 10, '#495057', '#212529', 3); }
    D.grad(BX - 40, BH - 5 + barDrop, 120, 10, '#ffe066', '#c99a1e', 5); label('COMFORT ZONE', BX + 20, BH - 50, 22, '#ffd43b', { spacing: 2 });
    D.grad(PX - 34, FY - 10, 68, 18, '#5a5f6b', '#2b2f3a', 4);
    let poleA; let poleB; let bend = 0;
    const run = () => { const p = M.gait(X0, runD(t), FY, S, 'run', { profile: true, lean: 4 }); const r = M.figure({ spec: 'kai', ...p, handR: [p.hip[0] + 40, p.hip[1] - 70], handL: [p.hip[0] + 6, p.hip[1] - 40], expr: 'determined' });
      const dx = r.handR[0] - r.handL[0]; const dy = r.handR[1] - r.handL[1]; const L = Math.hypot(dx, dy); const lower = M.smooth(prog(t, PLANT - 0.6, PLANT)); poleA = [r.handL[0] - dx / L * 60, r.handL[1] - dy / L * 60]; poleB = [lerp(r.handR[0] + dx / L * 330, PX, lower), lerp(r.handR[1] + dy / L * 330, FY - 4, lower)]; };
    const air = () => { const v = vault(Math.max(0, k)); const hands = v.grip ? [[v.sh[0] + 14, v.sh[1] - 66], [v.sh[0] + 4, v.sh[1] - 36]] : [null, null];
      M.figure({ spec: 'kai', hip: v.hip, ground: Math.max(v.footL[1], v.footR[1]) + 1, s: S, profile: true, lean: v.lean, footL: v.footL, footR: v.footR, handR: hands[0] ?? undefined, handL: hands[1] ?? undefined, armL: [170, 10], armR: [160, 10], elbow: 1, shadow: false, expr: 'determined' });
      if (v.grip) { poleA = [v.sh[0] + 14, v.sh[1] - 76]; poleB = [PX, FY - 4]; bend = Math.sin(Math.min(1, k / 0.6) * Math.PI) * 60; } else { const f = M.smooth(prog(k, 0.6, 1)); poleA = [lerp(v.sh[0], PX + 260, f), lerp(v.sh[1] - 60, FY - 20, f)]; poleB = [lerp(PX, PX + 40, f), FY - 4]; } };
    const lie = () => { const v = vault(1); M.figure({ spec: 'kai', hip: v.hip, ground: FY - 80, s: S, profile: true, lean: -95, footL: v.footL, footR: v.footR, armL: [170, 10], armR: [160, 10], shadow: false, expr: 'happy' }); poleA = [PX + 260, FY - 20]; poleB = [PX + 40, FY - 4]; };
    const cheer = () => { M.celebrate('kai2', BX + 160, FY - 80, S, t, UP + 0.1); poleA = [PX + 260, FY - 20]; poleB = [PX + 40, FY - 4]; };
    if (t < PLANT + 0.05) M.transition(t, PLANT - 0.12, 0.16, run, air);
    else if (t < LAND) air();
    else M.transition(t, UP - 0.15, 0.4, lie, cheer);
    if (poleA) { const cx = K.ctx(); const mx = (poleA[0] + poleB[0]) / 2; const my = (poleA[1] + poleB[1]) / 2; const nx = -(poleB[1] - poleA[1]); const ny = poleB[0] - poleA[0]; const nl = Math.hypot(nx, ny) || 1;
      for (const [col, w] of [['#495057', 9], ['#f1f3f5', 5]]) { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(poleA[0], poleA[1]); cx.quadraticCurveTo(mx + nx / nl * bend, my + ny / nl * bend, poleB[0], poleB[1]); cx.stroke(); } }
    if (t > UP) confetti(t, UP, BX + 150, FY - 900, 300);
  });
  D.finish(t, { vignette: 0.55 });
  title(landed ? 'OVER IT.' : 'COMFORT ZONE?', landed ? GREEN : '#ffffff', 300, 84, landed ? GREEN : undefined);
});
