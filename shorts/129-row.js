// PADDLE AGAINST IT. The current (EXCUSES, TIRED, LATER) pushes back; Kai paddles stroke after stroke and reaches the far shore.
const K = require('../engine/kit'); const M = require('../engine/motion');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const WY = 1200; const S = 0.75; const PER = 0.8; const ARRIVE = 5.4; const SHORE = 1640;
module.exports = makeShort(CUT, (t) => {
  dark(900); const c = K.ctx(); const ph = (t / PER) % 1; const n = Math.floor(t / PER);
  const bx = lerp(260, SHORE - 260, M.smooth(prog(t, 0, ARRIVE)) * 0.5 + prog(t, 0, ARRIVE) * 0.5) + Math.sin(ph * Math.PI * 2) * 6; const there = t > ARRIVE;
  const camX = Math.min(Math.max(540, bx + 100), SHORE - 200); camera({ x: camX, y: 1150, z: 1.35, t }, () => {
    card(SHORE, WY - 60, 900, 900, '#1f2a1e', 20); line([[SHORE + 120, WY - 60], [SHORE + 120, WY - 380]], '#adb5bd', 6); at(SHORE + 120, WY - 380, 1, () => { c.fillStyle = GREEN; c.beginPath(); c.moveTo(0, 0); c.lineTo(110 + Math.sin(t * 6) * 8, 30); c.lineTo(0, 64); c.closePath(); c.fill(); label('$', 40, 32, 30, '#0d1018'); });
    c.fillStyle = '#0d3b66'; c.fillRect(-600, WY, SHORE + 600, 800);
    ['EXCUSES', 'TIRED', 'LATER'].forEach((s, i) => { const x = ((-t * 260 + i * 520) % 1560 + 1560) % 1560 - 200 + (bx - 540); const y = WY + 90 + i * 70; const sx = (x + 60 - camX) * 1.35 + 540; if (sx > 860 || sx < 60) return; line([[x, y], [x + 120, y]], 'rgba(160,200,255,0.4)', 5); line([[x, y], [x + 22, y - 14]], 'rgba(160,200,255,0.4)', 5); line([[x, y], [x + 22, y + 14]], 'rgba(160,200,255,0.4)', 5); label(s, x + 60, y - 30, 20, '#74c0fc', { spacing: 2 }); });
    // the canoe
    at(bx, WY + 6, 1, () => { c.fillStyle = '#c2410c'; c.beginPath(); c.moveTo(-170, -30); c.quadraticCurveTo(0, 60, 170, -30); c.lineTo(150, -10); c.lineTo(-150, -10); c.closePath(); c.fill(); });
    // Kai kneels and paddles: the blade goes in at the front and pulls back along the side, then lifts forward again
    const inWater = ph < 0.6; const k = inWater ? ph / 0.6 : (ph - 0.6) / 0.4; const bladeX = inWater ? lerp(bx + 150, bx - 70, M.smooth(k)) : lerp(bx - 70, bx + 150, M.smooth(k)); const bladeY = inWater ? WY + 40 : WY - 40 - Math.sin(k * Math.PI) * 50;
    const seat = WY - 30; const hip = [bx - 20, seat - 10]; const top = [bx + 40 + (bladeX - bx) * 0.2, seat - 118]; const low = [bx + 40 + (bladeX - bx) * 0.55, seat - 48];
    if (there) M.figure({ spec: 'kai2', hip, ground: seat + 46, s: S, profile: true, footL: [bx + 40, seat + 40], footR: [bx + 60, seat + 40], lean: 0, handL: [bx - 30, seat - 250], handR: [bx + 10, seat - 260], expr: 'happy' });
    else { M.figure({ spec: 'kai', hip, ground: seat + 46, s: S, profile: true, footL: [bx + 40, seat + 40], footR: [bx + 60, seat + 40], lean: inWater ? lerp(26, -4, k) : lerp(-4, 26, k), handL: top, handR: low, expr: 'determined' });
      const dx = low[0] - top[0]; const dy = low[1] - top[1]; const L = Math.hypot(dx, dy); line([[top[0] - dx / L * 20, top[1] - dy / L * 20], [bladeX, bladeY]], '#8a5a3c', 8); at(bladeX, bladeY, 1, () => card(-14, -10, 28, 60, '#8a5a3c', 10), Math.atan2(dx, -dy) * -1);
      if (inWater) for (let i = 0; i < 3; i++) circle(bladeX + 20 + i * 18, WY - 6 - Math.sin(t * 20 + i) * 6, 6, 'rgba(255,255,255,0.5)'); }
    if (there) { spot(SHORE + 120, WY - 300, 300, 'rgba(57,255,20,0.2)'); confetti(t, ARRIVE, SHORE, WY - 800, 400); }
  });
  K.at(540, 420, 1, () => K.T(`STROKE ${n + 1}`, 0, 0, 30, '#9aa3b5', { spacing: 4 }));
  title(there ? 'YOU MADE IT ACROSS.' : 'PADDLE AGAINST IT.', there ? GREEN : '#ffffff', 300, 66, there ? GREEN : undefined);
});
