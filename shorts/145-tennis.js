// RETURN EVERYTHING. A machine fires balls labelled NO, NOT NOW, REJECTED. Kai steps in and swings a forehand at each one.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 1.0; const KX = 260; const MX = 820; const SHOTS = [0.8, 1.9, 3.0, 4.1]; const FLY = 0.55; const WORDS = ['NO', 'NOT NOW', 'REJECTED', 'TOO LATE'];
module.exports = makeShort(CUT, (t) => {
  const back = SHOTS.filter((a) => t > a + FLY).length; const done = t > SHOTS[3] + FLY + 0.6;
  camera({ x: 540, y: 1130, z: 1.04, shake: SHOTS.reduce((s, a) => s + impact(t, a + FLY, 5, 0.2), 0), t }, () => {
    BD.court(t, FY); D.mono('#2a2a40', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4); card(520, FY - 120, 10, 120, '#ced4da', 2); for (let i = 0; i < 6; i++) line([[490, FY - 120 + i * 20], [560, FY - 120 + i * 20]], 'rgba(255,255,255,0.25)', 2);
    card(MX - 50, FY - 180, 100, 180, '#495057', 14); circle(MX - 50, FY - 130, 22, '#212529'); label('DOUBT', MX, FY - 60, 18, '#ced4da', { spacing: 2 });
    // forehand: racket back early, step in, swing low to high across the body
    const cur = SHOTS.find((a) => t < a + FLY + 0.4) ?? SHOTS[3]; const k = t - (cur + FLY);
    const ang = k < -0.45 ? 40 : (k < -0.05 ? lerp(40, 170, M.smooth((k + 0.45) / 0.4)) : (k < 0.15 ? lerp(170, -40, M.smoother((k + 0.05) / 0.2)) : lerp(-40, 0, M.smooth((k - 0.15) / 0.5))));
    const lean = k > -0.1 && k < 0.3 ? 14 : 4; const p = A.sideStand(KX, FY, S, t, { lean, crouch: 24, stance: 1.5 });
    const sh = [p.hip[0] + Math.sin(lean * Math.PI / 180) * 134 * S, p.hip[1] - Math.cos(lean * Math.PI / 180) * 134 * S];
    const dir = [Math.cos((180 - ang) * Math.PI / 180), -Math.sin((ang - 90) * Math.PI / 180) * 0 + Math.sin((180 - ang) * Math.PI / 180) * 0.5 + 0.4];
    const hand = [sh[0] + Math.cos((ang - 180) * Math.PI / 180 * -1) * 110 * S * -1, sh[1] + 30 - Math.sin((ang) * Math.PI / 180) * 40];
    if (done) M.celebrate('kai2', KX, FY, S, t, SHOTS[3] + FLY + 0.6);
    else { M.figure({ spec: 'kai', ...p, handR: hand, armL: [60, 20], expr: 'determined' }); const rx = hand[0] + (hand[0] - sh[0]) * 0.5; const ry = hand[1] - 70; line([hand, [rx, ry]], '#495057', 7); K.ctx().strokeStyle = '#ffd43b'; K.ctx().lineWidth = 6; K.ctx().beginPath(); K.ctx().ellipse(rx, ry - 50, 34, 50, 0, 0, Math.PI * 2); K.ctx().stroke(); }
    SHOTS.forEach((a, i) => { if (t < a) return; const f = (t - a) / FLY; const g = f - 1; let x; let y;
      if (f < 1) { x = lerp(MX - 70, KX + 120, f); y = lerp(FY - 130, FY - 250, f) - Math.sin(f * Math.PI) * 120 + Math.abs(Math.sin(f * Math.PI * 2)) * 0; }
      else { if (g > 1.4) return; x = lerp(KX + 120, 1200, g / 1.4); y = FY - 250 - Math.sin(g / 1.4 * Math.PI) * 300; }
      at(x, y, 1, () => { circle(0, 0, 16, '#d8f5a2'); label(WORDS[i], 0, -34, 18, f < 1 ? '#ff8787' : GREEN, { spacing: 1 }); }); });
    if (done) confetti(t, SHOTS[3] + FLY + 0.6, 540, 900, 400);
  });
  K.at(540, 430, 1, () => pill(`RETURNED: ${back}`, 0, 0, 30, done ? GREEN : '#ffffff', { border: done ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(done ? 'SEND IT ALL BACK.' : 'RETURN EVERYTHING.', done ? GREEN : '#ffffff', 300, 70, done ? GREEN : undefined);
});
