// YOUR FIRST CUSTOMER. A street at night. Kai's little stand sells a $9 guide. People walk past. One stops, buys. Then a line forms.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, pill, confetti, spot, npc, coin } = require('./lib');
const CUT = 6.8; const FY = 1380; const S = 0.72; const BUY = 3.0; const LINE = 4.4; const SX = 330;
const people = [['#1c7ed6', 'curly'], ['#e8590c', 'short'], ['#9c36b5', 'bun'], ['#2f9e44', 'long'], ['#f59f00', 'short']];
module.exports = makeShort(CUT, (t) => {
  SC.sky(); SC.stars(40); const sold = t > BUY; const busy = t > LINE; const sales = busy ? Math.floor(lerp(1, 48, prog(t, LINE, 6.6))) : (sold ? 1 : 0);
  camera({ x: 560, y: 1230, z: 1.22, t }, () => {
    SC.skyline(FY - 60, -300, 1400, '#141a2a', 5); SC.street(FY); SC.lamp(150, FY); SC.lamp(900, FY);
    // Kai behind the counter
    if (busy && t > LINE + 0.4) { A.work('kai2', SX + 130, FY - 75, S, t, { handR: [SX + 230, FY - 200], expr: 'happy' }); } else A.work(sold ? 'kai2' : 'kai', SX + 130, FY - 75, S, t, { handR: sold && t < BUY + 0.5 ? [SX + 210, FY - 200] : undefined, handL: [SX + 90, FY - 175], expr: sold ? 'happy' : 'hopeful' });
    // the stand: counter, awning, sign
    card(SX - 20, FY - 170, 300, 170, '#6b4a2f', 6, '#3b2a20', 4); for (let i = 0; i < 5; i++) card(SX - 30 + i * 64, FY - 330, 64, 40, i % 2 ? '#f1f3f5' : GREEN, 4); line([[SX - 10, FY - 290], [SX - 10, FY - 170]], '#495057', 6); line([[SX + 270, FY - 290], [SX + 270, FY - 170]], '#495057', 6);
    card(SX + 20, FY - 150, 220, 70, '#0d1018', 8, GREEN, 3); label('GUIDE  $9', SX + 130, FY - 114, 30, GREEN, { spacing: 2 });
    for (let i = 0; i < 3; i++) card(SX + 30 + i * 70, FY - 200, 50, 30, '#f1f3f5', 4);
    if (sold) spot(SX + 130, FY - 200, 300, 'rgba(57,255,20,0.18)');
    // passers-by walk left to right; the 3rd stops at the counter to buy; later a queue
    people.forEach(([col, hair], i) => { const spec = npc(col, hair);
      if (!busy) { if (i === 2 && t > 1.8) { const x = Math.min(SX + 340, -80 + (t - 0.2) * 260); if (t < BUY + 0.6 && x >= SX + 340) { const r = A.work(spec, SX + 340, FY, S, t, { flip: true, handR: [SX + 250, FY - 180], expr: 'happy' }); if (t > BUY - 0.3 && t < BUY + 0.3) coin(lerp(r.handR[0], SX + 180, prog(t, BUY - 0.3, BUY)), FY - 200 - Math.sin(prog(t, BUY - 0.3, BUY) * Math.PI) * 60, 16, t * 10); } else if (t >= BUY + 0.6) M.walk(spec, SX + 340 - (t - BUY - 0.6) * 260, FY, S, { flip: true, expr: 'happy' }); else M.walk(spec, x, FY, S, {}); }
        else { const x = -120 + (t * 260) - i * 300; if (x > -120 && x < 860) K.alpha(Math.min(1, (860 - x) / 90), () => M.walk(spec, x, FY, S, { expr: 'neutral' })); } }
      else { if (i > 2) return; const qx = SX + 330 + i * 80; A.work(spec, qx, FY, S, t + i, { flip: true, armR: [10, 8], expr: 'happy' }); } });
    if (sold && t < BUY + 1.2) K.alpha(1 - prog(t, BUY + 0.8, BUY + 1.2), () => label('+$9', SX + 130, FY - 470 - prog(t, BUY, BUY + 1.2) * 60, 46, GREEN, { glow: GREEN }));
    if (busy) confetti(t, LINE, 540, 700, 600);
  });
  K.at(540, 430, 1, () => pill(`SALES: ${sales}`, 0, 0, 32, sold ? GREEN : '#ffffff', { border: sold ? GREEN : undefined }));
  title(busy ? 'THEN THEY LINE UP.' : (sold ? 'YOUR FIRST CUSTOMER.' : 'NOBODY STOPS. YET.'), sold ? GREEN : '#ffffff', 300, 64, sold ? GREEN : undefined);
});
