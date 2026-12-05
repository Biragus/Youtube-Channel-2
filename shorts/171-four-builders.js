// FOUR PEOPLE. SAME IDEA. The planner keeps drawing plans, the perfectionist keeps deleting and restarting,
// the quitter closes the laptop and leaves, and Kai ships it; the sales come in.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 20; const S = 0.62; const SHIP = 5.0; const QUIT = 4.6;
const BEATS = [[0, 'MONTH 1'], [4, 'MONTH 3'], [8, 'MONTH 6'], [12, 'MONTH 12']];
const P = (col, hair) => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: 'hoodie', color: col }, pants: '#2b2f3a', shoes: '#e5e5e5' });
const PEOPLE = [P('#1c7ed6', 'curly'), P('#9c36b5', 'bun'), P('#e8590c', 'short'), 'kai'];
const SALES = []; { let x = SHIP + 0.8; let g = 1.0; while (x < 16.5) { SALES.push(x); x += g; g = Math.max(0.1, g * 0.82); } }
const seated = (spec, x, t, o = {}) => { const k = Math.sin(t * 20) * (o.typing === false ? 0 : 1); M.sit(spec, x, U.GY, S, t, { seat: U.GY - 92, lean: 16, handR: [x + 126 + k * 5, U.GY - 152], handL: [x + 108 - k * 5, U.GY - 150], elbow: -1, expr: o.expr ?? 'determined', look: 0.4 }); };
module.exports = U.makeN({ n: 4, cut: CUT, head: ['FOUR PEOPLE.', 'SAME IDEA.', GREEN], beats: BEATS, lessonAt: 16.8, lesson: ['ONLY ONE SHIPPED.', 'DONE BEATS PERFECT.', GREEN],
  draw: (i, t, GY, w) => {
    U.laneBg(w, { wall: ['#2e3a4a', '#3a2e4a', '#4a3a2e', '#2e3a30'][i], wx: w - 300 }); D.mono(['#24304a', '#2e2440', '#3a2a24', '#22302a'][i], 0.3);
    const x = w * 0.3; const dx = x + 40;
    if (i === 0) { // the planner: at a whiteboard, more boxes and arrows every month, nothing built
      const bx = x + 120; D.shadow(bx + 150, GY + 4, 180, 0.4); D.grad(bx, GY - 300, 300, 200, '#f1f3f5', '#ced4da', 6); line([[bx + 40, GY - 100], [bx + 30, GY]], '#495057', 6); line([[bx + 260, GY - 100], [bx + 270, GY]], '#495057', 6);
      const n = Math.min(14, Math.floor(t * 1.2)); for (let j = 0; j < n; j++) { const cx = bx + 30 + (j % 5) * 54; const cy = GY - 280 + Math.floor(j / 5) * 60; K.ctx().strokeStyle = ['#1c7ed6', '#e03131', '#2f9e44'][j % 3]; K.ctx().lineWidth = 3; K.ctx().strokeRect(cx, cy, 40, 30); if (j % 5) line([[cx - 14, cy + 15], [cx, cy + 15]], '#495057', 2); }
      const k = t * 1.2 % 1; A.work(PEOPLE[0], x, GY, S, t, { handR: [bx + 40 + (n % 5) * 54 + k * 30, GY - 270 + Math.floor(n / 5) * 60], expr: t > 10 ? 'tired' : 'neutral' });
      U.tagN('THE PLANNER', '#74c0fc'); U.counterN('PLANS', String(n), '#74c0fc'); return; }
    U.desk(dx + 60, GY, 280); U.chair(x, GY);
    if (i === 1) { // the perfectionist: gets to 90%, deletes it all, starts again
      const cyc = 3.2; const ph = (t % cyc) / cyc; const pct = ph < 0.85 ? Math.round(ph / 0.85 * 90) : 0; const v = Math.floor(t / cyc) + 1;
      U.laptop(dx + 100, GY - 150, (sw) => { if (ph < 0.85) { K.T('VERSION ' + v, sw / 2, 22, 14, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * pct / 100, 12, '#da77f2', 6); K.T(pct + '%', sw / 2, 74, 16, '#da77f2'); } else K.T('DELETE ALL?', sw / 2, 48, 18, RED); });
      seated(PEOPLE[1], x, t, { expr: ph > 0.85 ? 'angry' : 'worried' }); U.tagN('THE PERFECTIONIST', '#da77f2'); U.counterN('VERSION', String(v), '#da77f2'); return; }
    if (i === 2) { // the quitter: gets started, shuts it, walks out
      const shut = M.smooth(prog(t, QUIT, QUIT + 0.3)); U.laptop(dx + 100, GY - 150, (sw) => { K.T('MY PRODUCT', sw / 2, 22, 14, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * 0.35 * prog(t, 0, QUIT), 12, '#ffa94d', 6); }, 1 - shut * 0.9);
      if (t < QUIT + 0.5) seated(PEOPLE[2], x, t, { expr: t > 3 ? 'tired' : 'neutral', typing: t < QUIT });
      else { const k = t - QUIT - 0.5; const px = x - k * 220; if (px > -120) K.alpha(Math.min(1, (px + 120) / 100), () => M.walk(PEOPLE[2], px, GY, S, { flip: true, expr: 'sad' })); }
      U.tagN('THE QUITTER', '#ffa94d'); U.counterN('PROGRESS', t > QUIT ? 'QUIT' : Math.round(35 * prog(t, 0, QUIT)) + '%', '#ffa94d'); return; }
    // Kai: finishes, ships, the sales come in
    const st = U.steps(t, SALES, 1); const sales = Math.round(st.v ** 1.6); const pct = Math.min(100, Math.round(prog(t, 0.2, SHIP - 0.4) * 100));
    U.laptop(dx + 100, GY - 150, (sw) => { if (t < SHIP) { K.T('MY PRODUCT', sw / 2, 22, 14, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * pct / 100, 12, GREEN, 6); K.T(pct + '%', sw / 2, 74, 16, GREEN); } else { K.T('SALES', sw / 2, 22, 14, '#adb5bd', { spacing: 3 }); at(sw / 2, 58, 1 + st.bump * 0.2, () => K.T(String(sales), 0, 0, 34, GREEN, { glow: GREEN, blur: 10 })); } });
    U.jar(dx + 290, GY - 150, Math.min(1, sales / 200));
    if (t < 15) seated(t > 12 ? 'kai2' : 'kai', x, t, { expr: t > SHIP ? 'happy' : 'determined', typing: t < SHIP || (t % 2) < 1 }); else M.transition(t, 15, 0.45, () => seated('kai2', x, t, { expr: 'happy', typing: false }), () => M.celebrate('kai2', x - 30, GY, S, t, 15.4));
    for (const s of SALES) { const k = prog(t, s, s + 0.5); if (k > 0 && k < 1) L.coin(lerp(dx + 180, dx + 290, k), GY - 230 - Math.sin(k * Math.PI) * 50, 10, k * 8); }
    U.tagN('KAI SHIPS IT', GREEN); U.counterN('EARNED', sales * 9, GREEN, st.bump);
  } });
