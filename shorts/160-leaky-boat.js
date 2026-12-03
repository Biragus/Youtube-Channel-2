// FIX THE LEAKS. Kai's boat has holes labelled SCROLLING, LATE NIGHTS, JUNK FOOD. Water rises. He bails, then patches each hole. The boat rises and sails.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, RED, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const WY = 1260; const S = 0.72; const BX = 540; const HOLES = [[390, 'SCROLLING', 1.6], [540, 'LATE NIGHTS', 2.6], [690, 'JUNK FOOD', 3.6]]; const SAIL = 4.6;
module.exports = makeShort(CUT, (t) => {
  SC.sky('#0e1526', '#1d2a44'); const c = K.ctx(); const open = HOLES.filter(([, , p]) => t < p).length; const sink = t < SAIL ? lerp(0, 60, prog(t, 0, 1.6)) - Math.max(0, 3 - open) * 14 : lerp(18, -10, prog(t, SAIL, SAIL + 0.6)); const sailing = t > SAIL; const bx = BX + (sailing ? (t - SAIL) ** 1.5 * 140 : 0);
  camera({ x: 540, y: 1190, z: 1.2, t }, () => {
    SC.water(WY, t, '#0b3561');
    at(bx, WY + sink, 1, () => { // hull, cut away so the holes and the water inside show
      c.fillStyle = '#6b4a2f'; c.beginPath(); c.moveTo(-230, -70); c.lineTo(230, -70); c.lineTo(190, 40); c.lineTo(-190, 40); c.closePath(); c.fill();
      if (!sailing) card(-200, -70 + Math.max(0, 50 - sink * 0.4), 400, Math.min(100, 20 + sink * 0.8), 'rgba(77,171,247,0.55)', 6);
      HOLES.forEach(([x, w, p]) => { const hx = x - BX; const fixed = t > p; card(hx - 22, 0, 44, 26, fixed ? '#c9a77a' : '#0b0d12', 6); if (!fixed) { for (let i = 0; i < 3; i++) circle(hx + Math.sin(t * 12 + i) * 6, -10 - ((t * 120 + i * 20) % 50), 5, 'rgba(160,210,255,0.8)'); label(w, hx, hx === 0 ? 104 : 70, 16, '#ff8787', { spacing: 1 }); } });
      if (sailing) { line([[0, -70], [0, -380]], '#adb5bd', 6); c.fillStyle = '#f1f3f5'; c.beginPath(); c.moveTo(6, -370); c.quadraticCurveTo(140 + Math.sin(t * 3) * 10, -230, 6, -90); c.closePath(); c.fill(); label('ON COURSE', 60, -230, 16, '#2f9e44', { spacing: 1 }); }
    });
    // Kai: kneels at the next open hole, hammers a patch over it; before the first patch he bails with a bucket
    const cur = HOLES.find(([, , p]) => t < p); const deck = WY + sink - 70;
    if (sailing) { M.celebrate('kai2', bx - 120, deck, S, t, SAIL + 0.3, { height: 40 }); confetti(t, SAIL + 0.3, bx, 800, 300); }
    else if (t < 0.9) { const b = Math.abs(Math.sin(t * 5)); const r = A.work('kai', bx - 140, deck, S, t, { crouch: 40 * (1 - b), lean: 30 * (1 - b), handR: [bx - 70 + b * 60, deck - 40 - b * 120], expr: 'worried' }); card(r.handR[0] - 16, r.handR[1] - 10, 32, 30, '#868e96', 4); }
    else if (!cur) A.work('kai2', bx - 120, deck, S, t, { expr: 'happy', look: 0.5 }); else { const hx = cur[0] + (bx - BX); const r = A.chop('kai', hx - 110, deck, S, t, { tool: 'hammer', period: 0.4, low: 70, len: 80, expr: 'determined' }); }
  });
  K.at(540, 430, 1, () => pill(sailing ? 'SAILING' : `LEAKS: ${open}`, 0, 0, 30, sailing ? GREEN : '#ff8787', { border: sailing ? GREEN : RED }));
  title(sailing ? 'NOW YOU CAN SAIL.' : 'FIX THE LEAKS FIRST.', sailing ? GREEN : '#ffffff', 300, 70, sailing ? GREEN : undefined);
});
