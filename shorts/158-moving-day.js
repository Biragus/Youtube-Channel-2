// ONE BOX AT A TIME (detailed). From a cramped flat with a RENT DUE notice to his own house across the street: Kai carries box after box. Last box in, lights on.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, GOLD, RED, lerp, prog, at, card, line, circle, rnd } = K;
const { label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1360; const S = 0.72; const A0 = 200; const H1 = 800; const TRIP = 1.25; const TRIPS = 4; const DONE = 0.3 + TRIPS * TRIP;
const box = (x, y, s = 1, rot = 0) => at(x, y, s, () => { D.grad(-45, -32, 90, 64, '#d9b38c', '#a77c52', 4); D.grad(-45, -32, 90, 12, '#e8c79e', '#d9b38c', 3); line([[-45, -6], [45, -6]], '#c9a06e', 6); line([[0, -32], [0, 32]], 'rgba(120,80,40,0.35)', 3); }, rot);
module.exports = makeShort(CUT, (t) => {
  const tr = Math.max(0, (t - 0.3) / TRIP); const n = Math.min(TRIPS, Math.floor(tr)); const ph = n >= TRIPS ? 1 : tr - n; const done = t > DONE; const lights = M.smooth(prog(t, DONE, DONE + 0.6));
  camera({ x: 520, y: 1210, z: 1.18, t }, () => {
    D.grad(-300, -300, 1700, 1700, '#0f1626', '#2e2c4a'); for (let q = 0; q < 50; q++) circle(rnd(q) * 1400 - 200, rnd(q + 9) * 700 + 100, 1.5, 'rgba(255,255,255,0.4)');
    D.bricks(A0 - 150, FY - 520, 300, 520, [74, 66, 70], 5); D.win(A0 - 100, FY - 470, 80, 90, false); D.win(A0 + 20, FY - 470, 80, 90, true); D.win(A0 - 100, FY - 330, 80, 90, false); D.grad(A0 - 40, FY - 150, 80, 150, '#3b2a20', '#24191a', 4);
    D.grad(-300, FY, 1700, 80, '#3a3f4b', '#2b2f3a'); D.grad(-300, FY + 80, 1700, 700, '#14171e', '#08090c'); for (let q = 0; q < 10; q++) card(-260 + q * 170, FY + 200, 80, 8, 'rgba(255,255,255,0.12)', 2);
    D.mono('#27304d', 0.32);
    // focused items: the notice on the old door, the new house, the boxes
    D.grad(A0 - 70, FY - 250, 140, 50, '#3b1f1f', '#2a1414', 6); label('RENT DUE', A0, FY - 225, 20, '#ff8787', { spacing: 2 });
    D.shadow(H1, FY + 4, 220, 0.55); D.hgrad(H1 - 160, FY - 260, 320, 260, '#c9b18c', '#9c8462', 4); const cx = K.ctx(); cx.fillStyle = '#7a2e22'; cx.beginPath(); cx.moveTo(H1 - 190, FY - 260); cx.lineTo(H1, FY - 410); cx.lineTo(H1 + 190, FY - 260); cx.closePath(); cx.fill(); for (let i = 0; i < 6; i++) line([[H1 - 180 + i * 16, FY - 268 - i * 24], [H1 + 180 - i * 16, FY - 268 - i * 24]], 'rgba(0,0,0,0.25)', 3);
    for (const wx of [H1 - 120, H1 + 50]) { D.grad(wx, FY - 220, 70, 70, lerp(0, 1, lights) > 0.5 ? '#ffe3a1' : '#1c2433', lerp(0, 1, lights) > 0.5 ? '#f0a84a' : '#111722', 4); if (lights > 0) D.glow(wx + 35, FY - 185, 120 * lights, 'rgba(255,200,120,0.4)'); line([[wx + 35, FY - 220], [wx + 35, FY - 150]], '#5a4a3a', 4); }
    D.grad(H1 - 34, FY - 130, 68, 130, lights > 0.5 ? '#ffe3a1' : '#5c3d24', lights > 0.5 ? '#f0a84a' : '#3b2a20', 4); D.grad(H1 - 60, FY - 16, 120, 16, '#7a7f8a', '#4a4f5a', 3);
    for (let i = 0; i < n; i++) box(H1 - 210 + (i % 2) * 8, FY - 32 - i * 62, 1, (i % 2 ? 0.03 : -0.02));
    if (done) { M.celebrate('kai2', H1 - 330, FY, S, t, DONE + 0.2); confetti(t, DONE + 0.2, H1, 760, 300); }
    else { const going = ph < 0.6; const k = going ? M.smooth(ph / 0.6) : M.smooth((ph - 0.6) / 0.4); const x0 = A0 + 110; const x1 = H1 - 300; const x = going ? lerp(x0, x1, k) : lerp(x1, x0, k);
      const p = M.gait(going ? x0 : x1, Math.abs(x - (going ? x0 : x1)), FY, S, 'walk', { profile: true, flip: !going, stride: 90 });
      const r = M.figure({ spec: 'kai', ...p, handR: going ? [p.hip[0] + 46, p.hip[1] - 70] : undefined, handL: going ? [p.hip[0] + 30, p.hip[1] - 60] : undefined, expr: going ? 'determined' : 'neutral' }); if (going) box(r.handR[0] + 10, r.handR[1] - 26, 1);
      if (n < TRIPS) for (let i = 0; i < TRIPS - n - (going ? 1 : 0); i++) box(A0 + 90, FY - 32 - i * 62, 0.95); }
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(done ? 'HOME' : `BOX ${Math.min(TRIPS, n + 1)} / ${TRIPS}`, 0, 0, 30, done ? GOLD : '#ffffff', { border: done ? GOLD : undefined }));
  title(done ? 'ONE BOX AT A TIME.' : 'FROM RENT TO OWN.', done ? GOLD : '#ffffff', 300, 70, done ? GOLD : undefined);
});
