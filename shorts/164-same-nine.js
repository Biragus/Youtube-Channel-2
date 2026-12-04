// SAME $9. Top: every morning he buys a $9 coffee: pay, sip, toss the cup; SPENT climbs.
// Bottom: Kai sells a $9 guide from his laptop; every sale drops a coin in the jar; EARNED climbs faster and faster.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 21; const S = 0.7; const BEATS = [[0, 'DAY 1'], [4, 'DAY 30'], [8, 'DAY 90'], [12, 'DAY 180'], [15.5, 'DAY 365']];
const dayAt = (t) => { const pts = [[0, 1], [4, 30], [8, 90], [12, 180], [15.5, 365], [18, 365]]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return 365; };
const CUPS = []; for (let x = 0.6; x < 17.5; x += 1.7) CUPS.push(x); // one visible coffee run every 1.7 s (each stands for many days)
const SALES = []; { let x = 1.2; let gap = 1.3; while (x < 17.6) { SALES.push(x); x += gap; gap = Math.max(0.1, gap * 0.85); } }
const cup = (x, y, full = 1, rot = 0) => at(x, y, 1, () => { D.grad(-14, -40, 28, 40, '#f8f9fa', '#ced4da', 4); D.grad(-16, -44, 32, 8, '#6b4a2f', '#3b2a20', 3); D.grad(-14, -26, 28, 12, '#c2410c', '#8a2e08', 2); if (full) for (let i = 0; i < 2; i++) { const k = ((K.ctx().__t ?? 0) + i * 0.5) % 1; } }, rot);
module.exports = U.make({ cut: CUT, head: ['SAME $9.', 'TWO MOVES.', GREEN], beats: BEATS, lessonAt: 17.8, lesson: ['ONE SPENT IT.', 'ONE SOLD FOR IT.', GREEN],
  draw: (y0, t, fy) => {
    U.room(y0, t, { night: 0, wx: y0 ? 760 : 820, lampX: y0 ? 140 : 300, wall: y0 ? '#2e3a4a' : '#4a3a3a', wall2: y0 ? '#1e2836' : '#2e2424' }); D.mono(y0 ? '#24304a' : '#3a2a30', 0.3);
    if (!y0) { // the café counter, a coffee machine, a bin; he pays, gets a cup, drinks, tosses it
      D.shadow(700, fy + 4, 220, 0.5); D.grad(560, fy - 150, 300, 150, '#6b4a2f', '#3b2a20', 6); D.grad(550, fy - 160, 320, 16, '#b98a5e', '#8a5a3c', 4); D.grad(760, fy - 270, 80, 110, '#495057', '#212529', 8); D.grad(772, fy - 250, 56, 30, '#212529', '#000000', 4); circle(800, fy - 200, 8, '#ff6b6b');
      D.grad(380, fy - 70, 50, 70, '#3a3f4b', '#23262e', 6);
      const i = Math.max(0, CUPS.filter((a) => t >= a).length - 1); const a = CUPS[i]; const k = t - a;
      const pay = M.smooth(prog(k, 0, 0.3)) * (1 - M.smooth(prog(k, 0.35, 0.6))); const sip = M.smooth(prog(k, 0.7, 1.0)) * (1 - M.smooth(prog(k, 1.2, 1.4))); const toss = prog(k, 1.4, 1.65);
      const hand = sip > 0.01 ? [lerp(570, 520, sip), lerp(fy - 170, fy - 236, sip)] : (pay > 0.01 ? [lerp(560, 640, pay), fy - 172] : [lerp(570, 470, M.smooth(toss)), lerp(fy - 170, fy - 120, M.smooth(toss))]);
      const r = A.work(U.him, 500, fy, S, t, { handR: hand, armL: [10, 8], tilt: sip * -14, expr: t > 10 ? 'tired' : 'neutral' });
      if (k > 0.55 && k < 1.5) cup(r.handR[0] + 10, r.handR[1] + 10, 1, -sip * 0.8); if (k >= 1.5 && toss < 1) cup(lerp(r.handR[0], 405, M.smooth(toss)), lerp(r.handR[1], fy - 80, toss) - Math.sin(toss * Math.PI) * 60, 0, toss * 6);
      if (pay > 0.5) L.coin(r.handR[0] + 8, r.handR[1] - 10, 10, t * 8);
      const spent = Math.round(dayAt(t)) * 9; U.tag(y0, 'SPENDS $9 A DAY', '#ff8787'); U.counter(y0, 'SPENT', -spent, '#ff8787', Math.max(0, 1 - (k - 0.3) / 0.3) * (k > 0.3 ? 1 : 0));
      return; }
    U.desk(560, fy, 300); const st = U.steps(t, SALES, 1); const sales = Math.round(st.v ** 1.7); const money = sales * 9;
    U.laptop(600, fy - 150, (w, h) => { K.T('NEW SALE', w / 2, 22, 13, '#adb5bd', { spacing: 3 }); at(w / 2, 58, 1 + st.bump * 0.2, () => K.T('+$9', 0, 0, 34, GREEN, { glow: GREEN, blur: 10 })); });
    U.jar(820, fy - 150, Math.min(1, sales / 300)); if (sales > 300) U.jar(890, fy - 150, Math.min(1, (sales - 300) / 300));
    const tap = Math.max(0, Math.sin(t * 5)) ** 4;
    if (t < 15.6) A.work('kai', 480, fy, S, t, { handR: [600 + tap * 20, fy - 176 - tap * 6], handL: [580, fy - 172], lean: 10, expr: 'determined' });
    else M.transition(t, 15.6, 0.45, () => A.work('kai', 480, fy, S, t, { handR: [600, fy - 176], handL: [580, fy - 172], lean: 10, expr: 'happy' }), () => M.celebrate('kai2', 470, fy, S, t, 16.0));
    for (const s of SALES) { const k = prog(t, s, s + 0.5); if (k > 0 && k < 1) L.coin(lerp(680, 820, k), lerp(fy - 230, fy - 170, k) - Math.sin(k * Math.PI) * 60, 10, k * 8); }
    U.tag(y0, 'SELLS A $9 GUIDE', GREEN); U.counter(y0, 'EARNED', money, GREEN, st.bump);
  } });
