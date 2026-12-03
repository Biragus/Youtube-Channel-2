// BE THE LIGHT (detailed). Storm at sea at night, boats lost in the dark. Kai climbs the lighthouse and lights the lamp; the boats turn toward it.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { makeShort, title, camera, confetti } = require('./lib');
const CUT = 6.8; const LX = 330; const BASE = 1420; const TOP = 760; const LIT = 3.9; const S = 0.5; const STEPS = 6;
function sea(t) { const cx = K.ctx();
  D.grad(-300, -300, 1700, 1700, '#0a0f1c', '#1c2a44'); for (let i = 0; i < 5; i++) D.blurred(6, () => D.grad(-200 + i * 300 + Math.sin(t * 0.3 + i) * 40, 420 + (i % 2) * 120, 520, 120, 'rgba(120,140,180,0.35)', 'rgba(60,70,100,0.15)', 60));
  D.blurred(3, () => { cx.fillStyle = '#1a2438'; cx.beginPath(); cx.moveTo(-300, 1250); for (let x = -300; x < 1400; x += 60) cx.lineTo(x, 1180 - Math.abs(Math.sin(x / 210)) * 90); cx.lineTo(1400, 1300); cx.closePath(); cx.fill(); });
  cx.fillStyle = '#16263f'; cx.beginPath(); cx.moveTo(-300, 1290); for (let x = -300; x <= 1400; x += 16) cx.lineTo(x, 1290 + Math.sin(x / 50 + t * 3) * 10 + Math.sin(x / 23 - t * 4) * 4); cx.lineTo(1400, 2400); cx.lineTo(-300, 2400); cx.closePath(); cx.fill();
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * 1500 + t * 30 * (rnd(i + 1) - 0.3)) % 1500 - 200; const y = 1310 + rnd(i + 3) * 260; line([[x, y], [x + 40 + rnd(i) * 40, y]], 'rgba(200,220,255,0.18)', 3); }
  D.grad(-300, BASE - 40, 820, 700, '#2a2f3a', '#14171e'); D.grad(-300, 1300, 1700, 700, 'rgba(22,38,63,0)', '#0f1a2c'); for (let i = 0; i < 9; i++) { const rx = -200 + i * 110; cx.fillStyle = '#323846'; cx.beginPath(); cx.ellipse(rx, BASE - 30 + (i % 3) * 14, 90, 40, 0, Math.PI, 0); cx.fill(); }
  for (let i = 0; i < 6; i++) { const k = ((t * 0.9 + i / 6) % 1); K.alpha((1 - k) * 0.6, () => D.glow(560 + i * 40 - k * 30, BASE - 10 - k * 60, 40 + k * 30, 'rgba(230,240,255,0.5)')); }
}
function lighthouse(t, lit) { const cx = K.ctx();
  D.shadow(LX, BASE + 4, 140, 0.6);
  cx.save(); cx.beginPath(); cx.moveTo(LX - 92, BASE); cx.lineTo(LX - 62, TOP); cx.lineTo(LX + 62, TOP); cx.lineTo(LX + 92, BASE); cx.closePath(); cx.clip();
  D.hgrad(LX - 100, TOP, 200, BASE - TOP, '#f1f3f5', '#9aa3b5'); for (let i = 0; i < 4; i++) D.hgrad(LX - 100, TOP + 70 + i * 170, 200, 80, '#e03131', '#8a1c1c');
  // cutaway: the inside with the stairs
  cx.fillStyle = '#141820'; cx.beginPath(); cx.moveTo(LX - 66, BASE - 30); cx.lineTo(LX - 44, TOP + 30); cx.lineTo(LX + 44, TOP + 30); cx.lineTo(LX + 66, BASE - 30); cx.closePath(); cx.fill(); D.glow(LX, (BASE + TOP) / 2, 120, lit ? 'rgba(255,220,150,0.18)' : 'rgba(120,140,190,0.08)');
  for (let i = 0; i <= STEPS; i++) { const y = BASE - 60 - i * ((BASE - TOP - 90) / STEPS); D.grad(LX - 50 + i * 2, y, 100 - i * 4, 10, '#6b4a2f', '#3b2a20', 2); }
  cx.restore();
  D.grad(LX - 74, TOP - 26, 148, 26, '#3a3f4b', '#23262e', 4); for (let i = 0; i < 7; i++) line([[LX - 70 + i * 23, TOP - 26], [LX - 70 + i * 23, TOP - 60]], '#3a3f4b', 4); line([[LX - 74, TOP - 60], [LX + 74, TOP - 60]], '#3a3f4b', 5);
  D.grad(LX - 52, TOP - 150, 104, 92, lit ? '#fff4c2' : '#1c2433', lit ? '#ffd27a' : '#111722', 8); line([[LX, TOP - 150], [LX, TOP - 58]], '#3a3f4b', 4);
  cx.fillStyle = '#2b2f3a'; cx.beginPath(); cx.moveTo(LX - 66, TOP - 150); cx.lineTo(LX, TOP - 210); cx.lineTo(LX + 66, TOP - 150); cx.closePath(); cx.fill(); circle(LX, TOP - 214, 8, '#3a3f4b');
}
function boat(x, y, s, t, i, lit) { at(x, y, s, () => { const cx = K.ctx(); D.grad(-80, -6, 160, 40, '#6b4a2f', '#3b2a20', 10); cx.fillStyle = '#7a5434'; cx.beginPath(); cx.moveTo(-90, -6); cx.lineTo(90, -6); cx.lineTo(70, 30); cx.lineTo(-70, 30); cx.closePath(); cx.fill();
  line([[0, -6], [0, -130]], '#adb5bd', 5); cx.fillStyle = '#e9ecef'; cx.beginPath(); cx.moveTo(4, -126); cx.quadraticCurveTo(70 + Math.sin(t * 2 + i) * 6, -70, 4, -14); cx.closePath(); cx.fill(); cx.fillStyle = '#ced4da'; cx.beginPath(); cx.moveTo(-4, -110); cx.lineTo(-50, -20); cx.lineTo(-4, -20); cx.closePath(); cx.fill();
  if (lit) { D.glow(-50, 10, 40, 'rgba(255,214,120,0.6)'); circle(-50, 10, 6, '#ffe8a3'); } }, Math.sin(t * 2 + i) * 0.06); }
module.exports = makeShort(CUT, (t) => {
  const lit = t > LIT; const cx = K.ctx();
  camera({ x: 560, y: lerp(1180, 1080, M.smooth(prog(t, 0.5, LIT))), z: 1.05, t }, () => {
    sea(t); D.mono('#22304e', 0.4);
    lighthouse(t, lit);
    if (lit) { const sw = Math.sin((t - LIT) * 1.4) * 0.25; cx.save(); cx.translate(LX, TOP - 104); cx.rotate(sw); const g = cx.createLinearGradient(0, 0, 1000, 0); g.addColorStop(0, 'rgba(255,236,170,0.55)'); g.addColorStop(1, 'rgba(255,236,170,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, -20); cx.lineTo(1100, -260); cx.lineTo(1100, 260); cx.lineTo(0, 20); cx.closePath(); cx.fill(); cx.restore(); D.glow(LX, TOP - 104, 240, 'rgba(255,236,170,0.6)'); }
    [[840, 1300], [700, 1260], [930, 1230]].forEach(([x, y], i) => { const steer = lit ? M.smooth(prog(t, LIT + 0.3 + i * 0.3, LIT + 2.4 + i * 0.3)) : 0; const bx = x + Math.sin(t * 1.1 + i * 2) * 26 * (1 - steer) - steer * (x - 600) * 0.7 - steer * 40; boat(bx, y + Math.sin(t * 2 + i) * 6, 0.75 + i * 0.08, t, i, lit); });
    // Kai climbs flight by flight (smoothly walking each landing), then reaches up and lights the lamp
    const v = prog(t, 0.3, LIT - 0.5) * STEPS; const lvl = Math.min(STEPS - 1, Math.floor(v)); const f = Math.min(1, v - lvl); const right = lvl % 2 === 0; const stepH = (BASE - TOP - 90) / STEPS;
    if (t < LIT - 0.5) { const g = lerp(BASE - 60 - lvl * stepH, BASE - 60 - (lvl + 1) * stepH, f); const x = right ? lerp(LX - 30, LX + 30, f) : lerp(LX + 30, LX - 30, f); const p = M.gait(0, f * 70, g, S, 'walk', { profile: true, flip: !right }); M.figure({ spec: 'kai', ...p, hip: [x, p.hip[1]], footL: [x + (p.footL[0] - p.hip[0]), p.footL[1]], footR: [x + (p.footR[0] - p.hip[0]), p.footR[1]], expr: 'determined' }); }
    else if (t < LIT + 0.8) { const reach = M.smooth(prog(t, LIT - 0.5, LIT)); A.work('kai', LX - 14, TOP - 26, S, t, { handR: [LX + 6, lerp(TOP - 70, TOP - 104, reach)], handL: [LX - 4, TOP - 60], expr: 'determined' }); }
    else M.celebrate('kai2', LX - 14, TOP - 26, S, t, LIT + 0.8, { height: 26 });
    if (!lit) for (let i = 0; i < 80; i++) { const x = rnd(i) * 1300 - 100; const y = ((t * 1300 + rnd(i + 9) * 1900) % 1900) - 50; line([[x, y], [x - 12, y + 40]], 'rgba(190,205,240,0.3)', 3); }
    if (lit && t > LIT + 1.6) confetti(t, LIT + 1.6, 720, 820, 400);
  });
  D.finish(t, { vignette: 0.6 });
  title(lit ? 'BE THE LIGHT.' : 'LOST IN THE DARK?', lit ? GOLD : '#ffffff', 300, 84, lit ? GOLD : undefined);
});
