// SAME $1,000. THREE MOVES. One spends it on stuff (bags pile up, the stuff loses value), one saves it in a jar (still $1,000),
// Kai spends it on learning and tools, builds a product and it grows.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 20; const S = 0.66; const BEATS = [[0, 'DAY 1'], [4, 'MONTH 3'], [8, 'MONTH 6'], [12, 'YEAR 1']];
const P = (col, hair) => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: 'tee', color: col }, pants: '#2b2f3a', shoes: '#e5e5e5' });
const SALES = []; { let x = 6.2; let g = 1.0; while (x < 16.5) { SALES.push(x); x += g; g = Math.max(0.1, g * 0.83); } }
const bag = (x, y, col, k = 1) => at(x, y, k, () => { D.grad(-30, -60, 60, 60, col, '#1a1d24', 6); K.ctx().strokeStyle = '#ced4da'; K.ctx().lineWidth = 4; K.ctx().beginPath(); K.ctx().arc(0, -60, 16, Math.PI, 0); K.ctx().stroke(); });
const BAGS = [[0.8, '#e03131'], [2.2, '#f59f00'], [3.6, '#1c7ed6'], [5.0, '#9c36b5'], [6.4, '#2f9e44'], [7.8, '#e8590c']];
module.exports = U.makeN({ n: 3, cut: CUT, head: ['SAME $1,000.', 'THREE MOVES.', GOLD], beats: BEATS, lessonAt: 16.8, lesson: ['SPEND IT. SAVE IT.', 'OR MAKE IT GROW.', GREEN],
  draw: (i, t, GY, w) => {
    U.laneBg(w, { wall: ['#4a3036', '#3a3a30', '#2e3a30'][i] }); D.mono(['#3a2430', '#33301f', '#22302a'][i], 0.3); const x = w * 0.32;
    if (i === 0) { // the shopper: walks in with each bag and drops it on the pile; the pile's value sinks
      const n = BAGS.filter(([a]) => t > a + 0.9).length; for (let j = 0; j < n; j++) bag(x + 180 + (j % 3) * 70, GY - Math.floor(j / 3) * 56, BAGS[j][1]);
      const cur = BAGS.find(([a]) => t >= a && t < a + 1.3); if (cur) { const k = (t - cur[0]) / 1.3; const px = lerp(x - 160, x, M.smooth(Math.min(1, k * 1.6))); const r = (k < 0.6 ? M.walk : (s, xx, g, sc, o) => A.work(s, xx, g, sc, t, o))(P('#e64980', 'long'), px, GY, S, { handR: k < 0.7 ? undefined : [x + 140, GY - 80], expr: 'happy' }); if (k < 0.7) bag(px + 34, GY - 70, cur[1], 0.7); }
      else A.work(P('#e64980', 'long'), x, GY, S, t, { expr: t > 12 ? 'sad' : 'neutral', look: 0.5 });
      const worth = Math.round(1000 * Math.exp(-Math.max(0, t - 1) * 0.12)); U.tagN('SPENDS IT', '#ff8787'); U.counterN('WORTH NOW', worth, '#ff8787'); return; }
    if (i === 1) { // the saver: puts it in a jar on a shelf and checks it; it never grows
      D.grad(x + 120, GY - 150, 260, 14, '#b98a5e', '#8a5a3c', 4); U.jar(x + 250, GY - 150, 0.5); const peek = Math.max(0, Math.sin(t * 0.9)) ** 6;
      A.work(P('#f59f00', 'short'), x, GY, S, t, { lean: peek * 16, handR: peek > 0.3 ? [x + 200, GY - 230] : undefined, expr: t > 12 ? 'worried' : 'neutral', look: 0.6 });
      U.tagN('SAVES IT', GOLD); U.counterN('IN THE JAR', 1000, GOLD); return; }
    // Kai: buys a course and tools (books arrive), learns, builds, then sales
    U.desk(x + 60, GY, 300); U.chair(x, GY); const books = Math.min(3, Math.floor(prog(t, 0.5, 3.5) * 3.99)); for (let j = 0; j < books; j++) D.grad(x + 300, GY - 172 - j * 16, 70, 14, ['#e03131', '#1c7ed6', '#2f9e44'][j], '#1a1d24', 3);
    const st = U.steps(t, SALES, 1); const sales = Math.round(st.v ** 1.7); const pct = Math.min(100, Math.round(prog(t, 3.5, 5.8) * 100));
    U.laptop(x + 120, GY - 150, (sw) => { if (t < 3.5) { K.T('COURSE', sw / 2, 24, 14, '#e9ecef', { spacing: 2 }); K.T('LESSON ' + Math.max(1, Math.ceil(t * 3)), sw / 2, 60, 18, '#74c0fc'); } else if (t < 6) { K.T('MY PRODUCT', sw / 2, 22, 14, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * pct / 100, 12, GREEN, 6); } else { K.T('SALES', sw / 2, 22, 14, '#adb5bd', { spacing: 3 }); at(sw / 2, 58, 1 + st.bump * 0.2, () => K.T(String(sales), 0, 0, 34, GREEN, { glow: GREEN, blur: 10 })); } });
    const k = Math.sin(t * 20); const sit = (spec, ex, typ) => M.sit(spec, x, GY, S, t, { seat: GY - 98, lean: 16, handR: [x + 150 + k * 5 * typ, GY - 160], handL: [x + 132 - k * 5 * typ, GY - 158], elbow: -1, expr: ex, look: 0.4 });
    if (t < 14.8) sit(t > 12 ? 'kai2' : 'kai', t > 6.2 ? 'happy' : 'determined', t < 6.2 ? 1 : 0.3); else M.transition(t, 14.8, 0.45, () => sit('kai2', 'happy', 0), () => M.celebrate('kai2', x - 30, GY, S, t, 15.2));
    for (const s of SALES) { const q = prog(t, s, s + 0.5); if (q > 0 && q < 1) L.coin(lerp(x + 200, x + 330, q), GY - 240 - Math.sin(q * Math.PI) * 40, 10, q * 8); }
    U.tagN('KAI INVESTS IN SKILLS', GREEN); U.counterN('NOW WORTH', t < 6.2 ? 0 : 1000 * 0 + sales * 27, GREEN, st.bump);
  } });
