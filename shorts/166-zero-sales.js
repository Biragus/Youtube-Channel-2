// SAME ZERO. Top: he launches, gets 0 sales, shuts the laptop and walks away. Bottom: Kai gets 0 too, writes down what to fix on the board, relaunches, and sales climb.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, RED, lerp, prog, at, line } = K;
const L = require('./lib');
const CUT = 21; const S = 0.7; const BEATS = [[0, 'LAUNCH 1'], [4.5, 'WEEK 2'], [9, 'LAUNCH 2'], [12.5, 'LAUNCH 3'], [15.5, 'MONTH 6']];
const QUIT = 3.2; const BOARD = [5.0, 7.6]; const FIXES = ['CLEARER TITLE', 'SOLVE ONE PROBLEM', 'ASK BUYERS'];
const SALES = []; { let x = 9.6; let gap = 1.0; while (x < 17.4) { SALES.push(x); x += gap; gap = Math.max(0.1, gap * 0.8); } }
module.exports = U.make({ cut: CUT, head: ['SAME ZERO SALES.', 'TWO REACTIONS.', GREEN], beats: BEATS, lessonAt: 17.8, lesson: ['ONE QUIT.', 'ONE ADJUSTED.', GREEN],
  draw: (y0, t, fy) => {
    U.room(y0, t, { wx: y0 ? 760 : 120, lampX: y0 ? 140 : 900 }); D.mono('#2a2440', 0.3); U.desk(560, fy, 300);
    if (!y0) { const shut = M.smooth(prog(t, QUIT, QUIT + 0.3)); U.chair(500, fy);
      U.laptop(600, fy - 150, (w) => { K.T('SALES', w / 2, 24, 14, '#adb5bd', { spacing: 3 }); K.T('0', w / 2, 62, 36, RED); }, 1 - shut * 0.9, 'rgba(255,100,100,0.2)');
      const sitting = () => M.sit(U.him, 500, fy, S, t, { seat: fy - 100, lean: 14, handR: [630, fy - 168], handL: [610, fy - 166], elbow: -1, expr: t > 1.5 ? 'sad' : 'hopeful', look: 0.4 });
      const slam = () => M.sit(U.him, 500, fy, S, t, { seat: fy - 100, lean: 20, handR: [660, fy - 200 + shut * 40], handL: [640, fy - 196 + shut * 40], elbow: -1, expr: 'angry', look: 0.4 });
      const leave = () => { const d = (t - QUIT - 0.8) * 200; const x = 470 - d; if (x > -120) K.alpha(Math.min(1, (x + 120) / 120), () => M.walk(U.him, x, fy, S, { flip: true, expr: 'sad' })); };
      const standing = () => { const st = M.stand(470, fy, S, t, {}); M.figure({ spec: U.him, ...st, profile: true, flip: true, expr: 'sad' }); };
      if (t < QUIT - 0.3) sitting(); else if (t < QUIT + 0.5) M.transition(t, QUIT - 0.3, 0.25, sitting, slam); else if (t < QUIT + 0.85) M.transition(t, QUIT + 0.5, 0.35, slam, standing); else leave();
      U.tag(y0, t > QUIT + 1 ? 'QUIT' : 'LAUNCHED', '#ff8787'); U.counter(y0, 'EARNED', 0, '#ff8787'); return; }
    // Kai: zero, then to the board to write fixes, back to relaunch, sales come in
    const bx = 220; D.shadow(bx + 110, fy + 4, 150, 0.45); D.grad(bx, fy - 330, 220, 150, '#f1f3f5', '#ced4da', 6); D.grad(bx - 8, fy - 338, 236, 10, '#868e96', '#495057', 4); line([[bx + 40, fy - 180], [bx + 30, fy]], '#495057', 6); line([[bx + 180, fy - 180], [bx + 190, fy]], '#495057', 6);
    FIXES.forEach((f, i) => { const k = prog(t, BOARD[0] + 0.4 + i * 0.7, BOARD[0] + 1.0 + i * 0.7); if (k > 0) { const c = K.ctx(); c.save(); c.beginPath(); c.rect(bx + 10, fy - 330, 200 * k, 150); c.clip(); K.T('✓ ' + f, bx + 16, fy - 300 + i * 40, 15, '#2b2f3a', { align: 'left', weight: 800 }); c.restore(); } });
    const st = U.steps(t, SALES, 1); const sales = Math.round(st.v ** 1.6);
    U.laptop(600, fy - 150, (w) => { K.T(t < 9.2 ? 'SALES' : 'RELAUNCHED', w / 2, 24, 14, '#adb5bd', { spacing: 2 }); at(w / 2, 62, 1 + st.bump * 0.2, () => K.T(String(sales), 0, 0, 36, sales ? GREEN : RED, sales ? { glow: GREEN, blur: 10 } : {})); }); U.chair(500, fy);
    const seat = (expr) => () => M.sit(t > 15.6 ? 'kai2' : 'kai', 500, fy, S, t, { seat: fy - 100, lean: 14, handR: [630, fy - 168], handL: [610, fy - 166], elbow: -1, expr, look: 0.4 });
    const toBoard = () => { const k = M.smooth(prog(t, BOARD[0] - 0.4, BOARD[0] + 0.2)); const x = lerp(480, 360, k); M.walk('kai', x, fy, S, { flip: true, expr: 'determined' }); };
    const write = () => { const w = Math.sin(t * 14) * 10; A.work('kai', 360, fy, S, t, { flip: true, handR: [280 + w, fy - 290 + ((t * 0.7) % 1) * 100], expr: 'determined' }); };
    const back = () => { const k = M.smooth(prog(t, BOARD[1], BOARD[1] + 0.8)); M.walk('kai', lerp(360, 480, k), fy, S, { expr: 'determined' }); };
    if (t < BOARD[0] - 0.4) seat(t > 1.5 ? 'sad' : 'hopeful')();
    else if (t < BOARD[0] + 0.2) M.transition(t, BOARD[0] - 0.4, 0.3, seat('sad'), toBoard);
    else if (t < BOARD[1]) M.transition(t, BOARD[0] + 0.2, 0.25, toBoard, write);
    else if (t < BOARD[1] + 0.8) M.transition(t, BOARD[1], 0.25, write, back);
    else if (t < 15.6) M.transition(t, BOARD[1] + 0.8, 0.3, back, seat('happy'));
    else M.transition(t, 15.6, 0.45, seat('happy'), () => M.celebrate('kai2', 470, fy, S, t, 16.0));
    for (const s of SALES) { const k = prog(t, s, s + 0.5); if (k > 0 && k < 1) L.coin(lerp(680, 780, k), fy - 230 - Math.sin(k * Math.PI) * 50, 10, k * 8); }
    U.tag(y0, t > BOARD[0] ? 'ADJUSTED' : 'LAUNCHED', GREEN); U.counter(y0, 'EARNED', sales * 9, GREEN, st.bump);
  } });
