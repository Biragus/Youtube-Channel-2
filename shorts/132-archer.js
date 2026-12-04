// AIM. MISS. ADJUST. Kai draws the bow; the first arrow goes high, the second low. He adjusts, breathes, and hits the centre.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 1.0; const KX = 220; const TX = 820; const TY = 1080; const SHOTS = [[1.2, -170], [2.8, 150], [4.4, 0]]; const FLY = 0.32;
module.exports = makeShort(CUT, (t) => {
 const c = K.ctx(); const fired = SHOTS.filter(([a]) => t > a).length; const bull = t > SHOTS[2][0] + FLY;
  camera({ x: 540, y: 1120, z: 1.04, shake: impact(t, SHOTS[2][0] + FLY, 12), t }, () => {
    BD.field(t, FY); D.mono('#24304a', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    for (const sd of [-1, 1]) { line([[TX + sd * 20, TY + 80], [TX + sd * 60, FY]], '#5c3d24', 12); line([[TX + sd * 20, TY + 80], [TX + sd * 60, FY]], '#8a5a3c', 6); }
    if (bull) spot(TX, TY, 260, 'rgba(57,255,20,0.35)');
    D.shadow(TX, FY + 4, 110, 0.45); at(TX, TY, 1, () => D.P.target(100)); label('GOAL', TX, TY - 130, 30, '#ffffff', { spacing: 4 });
    // Kai: the bow hand is held out toward the target, the string hand pulls back to the cheek, then lets go
    const cur = SHOTS.find(([a]) => t < a + 1.0) ?? SHOTS[2]; const [ta, aimDy] = cur; const k = t - ta; const draw = k < -0.7 ? 0 : (k < 0 ? M.smooth((k + 0.7) / 0.5) : Math.max(0, 1 - k / 0.12));
    const aim = (fired < 2 ? aimDy : 0) * 0.08 + (t > SHOTS[1][0] + 0.4 && t < SHOTS[2][0] ? Math.sin(t * 3) * 2 : 0);
    const sy = FY - 150 * S - 120 * S; const bowH = [KX + 150, sy - aim]; const strH = [lerp(KX + 120, KX + 30, draw), sy - aim * 0.3 + 4];
    A.work('kai', KX, FY, S, t, { handR: strH, handL: bowH, lean: -2, expr: bull ? 'happy' : 'determined' });
    c.strokeStyle = '#8a5a3c'; c.lineWidth = 8; c.beginPath(); c.arc(bowH[0] - 60, bowH[1], 110, -0.95, 0.95); c.stroke();
    const tipU = [bowH[0] - 60 + Math.cos(-0.95) * 110, bowH[1] + Math.sin(-0.95) * 110]; const tipD = [tipU[0], bowH[1] - Math.sin(-0.95) * 110];
    c.strokeStyle = '#e9ecef'; c.lineWidth = 2; c.beginPath(); c.moveTo(tipU[0], tipU[1]); c.lineTo(strH[0], strH[1]); c.lineTo(tipD[0], tipD[1]); c.stroke();
    if (k > -0.7 && k < 0) line([[strH[0], strH[1]], [strH[0] + 170, strH[1] - aim]], '#ced4da', 5);
    // arrows in flight and stuck where they landed
    // arrows fly ballistically (gravity, nose follows the velocity): misses sail past the target, one over, one under into the ground; the last sticks in the centre
    SHOTS.forEach(([a, dy], i) => { if (t < a) return; const g = 900; const p0 = [KX + 290, sy]; const aimP = [TX - 60, TY + dy * (i < 2 ? 1.05 : 0)]; const T = FLY; const vx = (aimP[0] - p0[0]) / T; const vy = (aimP[1] - p0[1]) / T - 0.5 * g * T;
      let tau = t - a; const hit = i === 2 && tau >= T; const yAt = (u) => p0[1] + vy * u + 0.5 * g * u * u; let stuck = false;
      if (hit) tau = T; else if (i === 1) { const tg = (-vy + Math.sqrt(vy * vy + 2 * g * (FY - 6 - p0[1]))) / g; if (tau >= tg) { tau = tg; stuck = true; } }
      const x = p0[0] + vx * tau; const y = yAt(tau); if (x > 1300) return; const ang = Math.atan2(vy + g * tau, vx);
      at(x, y, 1, () => { line([[-150, 0], [0, 0]], '#ced4da', 5); K.ctx().fillStyle = '#495057'; K.ctx().beginPath(); K.ctx().moveTo(8, 0); K.ctx().lineTo(-10, -8); K.ctx().lineTo(-10, 8); K.ctx().fill(); line([[-150, 0], [-130, -12]], RED, 4); line([[-150, 0], [-130, 12]], RED, 4); }, ang);
      if (i < 2 && tau > T * 0.9) K.alpha(1 - prog(t, a + T + 0.8, a + T + 1.1), () => label('MISS', TX, TY + (dy < 0 ? -170 : 150), 26, '#ff8787', { spacing: 3 })); });
    if (bull) confetti(t, SHOTS[2][0] + FLY, TX, TY - 400, 300);
  });
  K.at(540, 420, 1, () => pill(bull ? 'BULLSEYE' : (fired === 0 ? 'SHOT 1' : (fired === 1 ? 'TOO HIGH' : (fired === 2 ? 'TOO LOW. ADJUST.' : 'BREATHE'))), 0, 0, 30, bull ? GREEN : '#ffffff', { border: bull ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(bull ? 'ADJUST. HIT.' : 'AIM. MISS. ADJUST.', bull ? GREEN : '#ffffff', 300, 72, bull ? GREEN : undefined);
});
