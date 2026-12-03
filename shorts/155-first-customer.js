// YOUR FIRST CUSTOMER (detailed style). A street at night: a café, a closed shop, wet pavement. Kai's little cart sells a $9 guide.
// People walk past. One stops, pays, takes a copy. Then a line forms and the jar fills.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { label, makeShort, title, camera, pill, confetti, coin } = require('./lib');
const CUT = 6.8; const FY = 1380; const S = 0.74; const SX = 330; const ARRIVE = 2.7; const PAY = 3.15; const HAND = 3.55; const LEAVE = 4.0; const LINE = 4.6;
const person = (top, col, hair, pants = '#2b2f3a', acc) => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: top, color: col, shirt: '#e9ecef' }, pants, shoes: '#e5e5e5', acc });
const P = [person('blazer', '#5c6f8a', 'short', '#23262e'), person('hoodie', '#9c36b5', 'bun'), person('tee', '#e8590c', 'curly', '#1f2a44', ['cap']), person('blazer', '#2f6f5e', 'long'), person('hoodie', '#1c7ed6', 'short')];
const booklet = (x, y, s = 1, rot = 0) => at(x, y, s, () => { card(-22, -30, 44, 60, '#1e7a33', 4); card(-22, -30, 6, 60, '#145524', 2); card(16, -28, 4, 56, '#f1f3f5', 1); label('FROM', 2, -10, 8, '#d3f9d8', { spacing: 1 }); label('ZERO', 2, 2, 8, '#d3f9d8', { spacing: 1 }); }, rot);

function street(t) {
  const cx = K.ctx();
  // sky and far city, softened by haze
  D.grad(-300, -200, 1700, 1000, '#0b1020', '#2a2244'); D.glow(840, 470, 160, 'rgba(255,240,210,0.25)'); circle(840, 470, 46, '#f3ecd6');
  D.blurred(2, () => { for (let i = 0; i < 16; i++) { const w = 70 + rnd(i + 2) * 90; const h = 140 + rnd(i + 5) * 260; const x = -260 + i * 100; D.grad(x, 760 - h, w, h + 60, '#2a3150', '#1d2238'); for (let r = 0; r < 6; r++) if (rnd(i * 9 + r) > 0.55) card(x + 14 + (r % 2) * 30, 780 - h + r * 36, 10, 14, 'rgba(255,214,140,0.5)', 2); } });
  // left building: brick café with a warm window and striped awning
  D.bricks(-120, 620, 560, FY - 620, [96, 54, 42], 3); D.grad(-120, 600, 560, 30, '#3a2a24', '#24191a');
  D.win(-60, 700, 150, 170, true); D.win(170, 700, 150, 170, true); D.win(-40, 1010, 300, 260, true, { top: '#ffd89a', bottom: '#e08a3c' });
  for (let i = 0; i < 6; i++) { const x = -60 + i * 56; D.grad(x, 960, 56, 46, i % 2 ? '#f1f3f5' : '#b03a2e', i % 2 ? '#c9ccd2' : '#7a2620'); cx.fillStyle = i % 2 ? '#c9ccd2' : '#7a2620'; cx.beginPath(); cx.arc(x + 28, 1006, 28, 0, Math.PI); cx.fill(); }
  // right building: darker, a shutter and a flickering neon sign, fire escape
  D.bricks(450, 560, 760, FY - 560, [70, 62, 74], 8); D.win(520, 640, 130, 150, rnd(Math.floor(t * 0.5)) > 0.3); D.win(720, 640, 130, 150, false); D.win(520, 880, 130, 150, false); D.win(720, 880, 130, 150, true, { top: '#cfe3ff', bottom: '#7aa0d6' });
  for (let i = 0; i < 3; i++) { line([[500, 820 + i * 240], [880, 820 + i * 240]], '#1a1d24', 6); for (let q = 0; q < 10; q++) line([[500 + q * 42, 820 + i * 240], [500 + q * 42, 860 + i * 240]], '#1a1d24', 3); }
  D.grad(600, 1110, 300, 270, '#5a5f6b', '#3a3f4b'); for (let i = 0; i < 12; i++) line([[600, 1120 + i * 22], [900, 1120 + i * 22]], 'rgba(0,0,0,0.25)', 3); 
  const on = Math.sin(t * 13) > -0.85 || rnd(Math.floor(t * 9)) > 0.4; if (on) D.glow(860, 1060, 120, 'rgba(255,80,160,0.25)'); 
  // pavement tiles, kerb, wet road with lamp reflections, a steaming manhole
  D.grad(-300, FY, 1700, 70, '#3a3f4b', '#2b2f3a'); for (let i = 0; i < 26; i++) line([[-300 + i * 70, FY], [-310 + i * 70, FY + 70]], 'rgba(0,0,0,0.3)', 2); D.grad(-300, FY + 66, 1700, 14, '#5a5f6b', '#3a3f4b');
  D.grad(-300, FY + 80, 1700, 700, '#12151c', '#07080c'); D.blurred(10, () => { for (const lx of [70, 990]) D.grad(lx, FY + 90, 50, 260, 'rgba(255,214,140,0.35)', 'rgba(255,214,140,0)'); D.grad(60, FY + 90, 260, 200, 'rgba(255,200,120,0.18)', 'rgba(0,0,0,0)'); });
  for (let i = 0; i < 10; i++) card(-260 + i * 170, FY + 200, 80, 8, 'rgba(255,255,255,0.12)', 2);
  card(760, FY + 130, 110, 20, '#2b2f3a', 10); for (let i = 0; i < 4; i++) { const k = ((t * 0.35 + i / 4) % 1); K.alpha((1 - k) * 0.5, () => D.glow(815 + Math.sin(k * 6 + i) * 20, FY + 120 - k * 240, 40 + k * 40, 'rgba(220,225,235,0.4)')); }
  // street lamps
  for (const lx of [70, 990]) { D.cone(lx + 44, FY - 400, 360, 400); D.grad(lx - 6, FY - 420, 12, 420, '#4a4f5e', '#2b2f3a'); line([[lx, FY - 420], [lx + 44, FY - 420]], '#4a4f5e', 8); D.glow(lx + 44, FY - 404, 90, 'rgba(255,220,150,0.55)'); circle(lx + 44, FY - 406, 13, '#fff4d6'); D.glow(lx + 44, FY + 10, 160, 'rgba(255,210,140,0.12)'); }
}

function foreground(t) {
  const cx = K.ctx(); const y = FY + 60;
  D.shadow(40, y + 6, 40); D.grad(18, y - 70, 44, 70, '#c92a2a', '#7a1c1c', 10); D.grad(12, y - 84, 56, 18, '#e03131', '#a61e1e', 8); circle(40, y - 40, 7, '#ffd43b');
  D.shadow(980, y + 6, 50); D.grad(944, y - 110, 72, 110, '#3a3f4b', '#23262e', 8); D.grad(938, y - 122, 84, 16, '#4a4f5e', '#2b2f3a', 6);
  // puddle with the neon in it
  cx.save(); cx.beginPath(); cx.ellipse(780, FY + 330, 180, 26, 0, 0, Math.PI * 2); cx.clip(); D.grad(600, FY + 300, 360, 60, '#1a1d26', '#0f1117'); const on = Math.sin(t * 13) > -0.85; if (on) D.glow(840, FY + 330, 120, 'rgba(255,80,160,0.35)'); D.glow(560, FY + 330, 90, 'rgba(255,214,140,0.25)'); cx.restore();
  // a parked car, nose to the left, half in frame
  const cy = FY + 520; D.shadow(260, cy + 10, 300, 0.6); D.grad(-60, cy - 150, 640, 130, '#7a1f2b', '#4a121a', 40); D.grad(60, cy - 250, 380, 110, '#6a1a25', '#4a121a', 50);
  D.grad(90, cy - 236, 150, 84, '#9cc3e6', '#3b5878', 14); D.grad(256, cy - 236, 160, 84, '#9cc3e6', '#3b5878', 14); line([[95, cy - 230], [150, cy - 160]], 'rgba(255,255,255,0.35)', 6);
  for (const wx of [70, 440]) { circle(wx, cy - 16, 58, '#111318'); circle(wx, cy - 16, 34, '#868e96'); circle(wx, cy - 16, 12, '#ced4da'); }
  D.glow(-40, cy - 110, 80, 'rgba(255,240,200,0.5)'); card(-56, cy - 126, 30, 26, '#fff4d6', 8); D.grad(-60, cy - 92, 640, 6, 'rgba(255,255,255,0.18)', 'rgba(255,255,255,0)');
}
function cart(t, sales) {
  const cx = K.ctx(); const x = SX; const top = FY - 190;
  D.shadow(x + 150, FY + 6, 190, 0.5);
  // awning on two poles, striped canopy with a scalloped edge, a string of bulbs underneath
  D.grad(x - 4, top - 230, 10, 230, '#6b4a2f', '#3b2a20'); D.grad(x + 294, top - 230, 10, 230, '#6b4a2f', '#3b2a20');
  for (let i = 0; i < 6; i++) { const sx = x - 30 + i * 60; D.grad(sx, top - 280, 60, 60, i % 2 ? '#f8f9fa' : '#2f9e44', i % 2 ? '#ced4da' : '#1e6e30'); cx.fillStyle = i % 2 ? '#ced4da' : '#1e6e30'; cx.beginPath(); cx.arc(sx + 30, top - 220, 30, 0, Math.PI); cx.fill(); }
  D.grad(x - 34, top - 292, 368, 16, '#1e6e30', '#145524', 6); D.bulbs(x, x + 300, top - 196, 22, 6, t);
  // the counter: plank front, a lighter top board, wheels with spokes
  D.grad(x, top, 300, 150, '#8a5a3c', '#5c3d24', 6); for (let i = 1; i < 5; i++) line([[x + 6, top + i * 30], [x + 294, top + i * 30]], 'rgba(0,0,0,0.22)', 2); D.grad(x - 12, top - 14, 324, 18, '#b98a5e', '#8a5a3c', 5);
  for (const wx of [x + 50, x + 250]) { circle(wx, FY - 26, 30, '#2b2f3a'); circle(wx, FY - 26, 22, '#495057'); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + t * 0.2; line([[wx, FY - 26], [wx + Math.cos(a) * 20, FY - 26 + Math.sin(a) * 20]], '#2b2f3a', 3); } circle(wx, FY - 26, 6, '#adb5bd'); }
  // chalkboard on the front
  D.grad(x + 34, top + 16, 232, 112, '#2a3a2e', '#1c2820', 6); cx.strokeStyle = '#a77c52'; cx.lineWidth = 7; cx.strokeRect(x + 34, top + 16, 232, 112);
  label('THE GUIDE', x + 150, top + 48, 28, '#f1f3f5', { spacing: 2 }); label('$9', x + 150, top + 86, 34, '#ffd43b', { spacing: 2 }); label('sell what you know', x + 150, top + 114, 13, '#c3d1c6', { spacing: 1, weight: 700 });
  // on the counter: stacks of the guide, a coin jar that fills, a little laptop with the sales count
  for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) booklet(x + 40 + s * 50, top - 28 - i * 7, 0.8, 0);
  D.grad(x + 200, top - 74, 56, 62, 'rgba(200,230,255,0.25)', 'rgba(200,230,255,0.12)', 8); const fill = Math.min(1, sales / 40); if (sales > 0) D.grad(x + 204, top - 16 - 50 * fill, 48, 4 + 50 * fill, '#ffd43b', '#c99a1e', 6); line([[x + 208, top - 66], [x + 208, top - 22]], 'rgba(255,255,255,0.5)', 3);
  D.grad(x + 120, top - 70, 64, 44, '#2b2f3a', '#1a1d24', 4); card(x + 124, top - 66, 56, 36, '#0d2a17', 2); label(String(sales), x + 152, top - 48, 16, GREEN, { spacing: 1 }); card(x + 112, top - 26, 80, 8, '#3a3f4d', 3);
}

module.exports = makeShort(CUT, (t) => {
  const sold = t > PAY; const busy = t > LINE; const sales = sold ? Math.max(1, Math.floor(lerp(1, 48, prog(t, LINE, 6.6) ** 1.3))) : 0;
  camera({ x: lerp(560, 580, t / CUT), y: lerp(1170, 1190, t / CUT), z: lerp(1.16, 1.22, t / CUT), t }, () => {
    street(t); foreground(t); D.mono('#25304d', 0.45);
    // Kai behind the counter (drawn before the cart)
    { const give = prog(t, HAND - 0.35, HAND); const back = prog(t, HAND + 0.2, HAND + 0.5); const serve = t > LINE ? Math.max(0, Math.sin((t - LINE) * 3.2)) : 0;
      const hr = sold && t < HAND + 0.5 ? [lerp(SX + 200, SX + 300, give) - back * 100, FY - 230] : [SX + 200 + serve * 90, FY - 214 - serve * 16];
      const r = A.work(sold ? 'kai2' : 'kai', SX + 150, FY - 34, S, t, { handR: hr, handL: [SX + 110, FY - 205], expr: sold ? 'happy' : (t > ARRIVE ? 'hopeful' : 'neutral'), look: t < ARRIVE ? Math.sin(t * 1.5) * 0.6 : 0.6 });
      if ((sold && t < HAND) || serve > 0.4) booklet(r.handR[0] + 10, r.handR[1] - 8, 0.9, -0.2); }
    cart(t, sales);
    // passers-by walk past, the customer stops, pays, takes the guide and leaves; then a queue
    [[0, 0.0], [1, 1.1]].forEach(([pi, d]) => { const x = -140 + (t - d) * 250; if (x > -140 && x < 860) K.alpha(Math.min(1, (860 - x) / 90), () => { D.shadow(x, FY + 46, 60); M.walk(P[pi], x, FY + 44, S * 1.08, { expr: 'neutral' }); }); });
    const spec = P[2]; let r;
    if (t > 1.2 && t < ARRIVE) { const px = lerp(880, 720, M.smooth(prog(t, 1.2, ARRIVE))); K.alpha(prog(t, 1.2, 1.6), () => { r = M.figure({ spec, ...M.gait(880, 880 - px, FY, S, 'walk', { profile: true, flip: true }), expr: 'neutral' }); }); }
    else if (t >= ARRIVE && t < LEAVE) { const pay = prog(t, PAY - 0.35, PAY); const take = prog(t, HAND - 0.2, HAND + 0.1); r = A.work(spec, 720, FY, S, t, { flip: true, handR: t < PAY + 0.2 ? [lerp(680, 650, pay), FY - 230 + pay * 10] : [lerp(680, 640, take), FY - 230], expr: t > HAND ? 'happy' : 'hopeful' });
      if (t > PAY - 0.35 && t < PAY) coin(lerp(650, SX + 228, pay), FY - 250 - Math.sin(pay * Math.PI) * 90, 14, t * 12); if (t > HAND) booklet(r.handR[0] - 6, r.handR[1] - 8, 0.9, 0.2); }
    else if (t >= LEAVE) { const d = (t - LEAVE) * 250; const x = 720 - d; if (x > -140) K.alpha(Math.min(1, (x + 140) / 120), () => { D.shadow(x, FY + 46, 60); const p = M.gait(720, d, FY + 44, S * 1.08, 'walk', { profile: true, flip: true }); const rr = M.figure({ spec, ...p, handR: [p.hip[0] - 30, p.hip[1] - 70], expr: 'happy' }); booklet(rr.handR[0] - 8, rr.handR[1] - 6, 0.9, -0.1); }); }
    for (let i = 0; i < 3; i++) { const a0 = LEAVE - 0.3 + i * 0.6; if (t < a0) continue; const slot = 690 + i * 84; const k = M.smooth(prog(t, a0, a0 + 1.1)); const x = lerp(880, slot, k);
      K.alpha(prog(t, a0, a0 + 0.3), () => { if (k < 1) M.figure({ spec: P[(i + 3) % 5], ...M.gait(880, 880 - x, FY, S, 'walk', { profile: true, flip: true }), expr: 'happy' }); else A.work(P[(i + 3) % 5], slot, FY, S, t + i, { flip: true, armR: [14, 10], expr: 'happy' }); }); }
    if (sold && t < PAY + 1.1) K.alpha(1 - prog(t, PAY + 0.7, PAY + 1.1), () => { D.glow(SX + 228, FY - 330 - prog(t, PAY, PAY + 1.1) * 60, 80, 'rgba(57,255,20,0.35)'); label('+$9', SX + 228, FY - 330 - prog(t, PAY, PAY + 1.1) * 60, 44, GREEN, { glow: GREEN }); });
    if (t > LINE + 1.2) confetti(t, LINE + 1.2, 520, 760, 600);
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(`SALES: ${sales}`, 0, 0, 32, sold ? GREEN : '#ffffff', { border: sold ? GREEN : undefined }));
  title(busy ? 'THEN THEY LINE UP.' : (sold ? 'YOUR FIRST CUSTOMER.' : 'NOBODY STOPS. YET.'), sold ? GREEN : '#ffffff', 300, 64, sold ? GREEN : undefined);
});
