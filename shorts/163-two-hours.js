// SAME 2 HOURS A NIGHT. Top: he scrolls on the couch every night; screen time climbs, money stays $0.
// Bottom: Kai writes a guide at his desk, publishes it, and sales start coming in. A year later, a two-line lesson.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 22; const PUB = 6.2; const SUIT = 15.6; const S = 0.7;
const BEATS = [[0, 'MONTH 1'], [4, 'MONTH 3'], [8, 'MONTH 6'], [12, 'MONTH 9'], [15.5, 'MONTH 12']];
// sale times: none before publishing, then faster and faster
const SALES = []; { let x = PUB + 1.0; let gap = 1.1; while (x < 18.5) { SALES.push(x); x += gap; gap = Math.max(0.09, gap * 0.82); } }
module.exports = U.make({ cut: CUT, head: ['SAME 2 HOURS A NIGHT.', 'TWO CHOICES.', GREEN], beats: BEATS, lessonAt: 18.6, lesson: ['ONE SCROLLED.', 'ONE BUILT AN ASSET.', GREEN],
  draw: (y0, t, fy) => {
    U.room(y0, t, { wx: y0 ? 760 : 120, lampX: y0 ? 140 : 900 }); D.mono('#2a2440', 0.3);
    if (!y0) { // him: on the couch with his phone, thumb flicking, getting more tired
      U.couch(360, fy); const flick = Math.max(0, Math.sin(t * 7)) ** 3;
      M.sit(U.him, 470, fy, S, t, { seat: fy - 92, lean: 12, tilt: 14, handR: [530, fy - 200 - flick * 8], handL: [520, fy - 180], elbow: -1, prop: 'phone', expr: t > 12 ? 'tired' : 'neutral', look: 0.4 });
      D.glow(530, fy - 220, 80, 'rgba(120,190,255,0.35)');
      U.tag(y0, 'SCROLLS', '#ff8787'); U.counter(y0, 'SCREEN TIME ' + Math.round(lerp(0, 730, prog(t, 0, 18.5))) + 'H', 0, '#ff8787');
      return; }
    // Kai: at his desk writing, publishes, sales roll in; a year later he's in the suit
    U.desk(560, fy, 300); U.chair(500, fy); const pct = Math.min(100, Math.round(prog(t, 0.3, PUB - 0.6) * 100)); const st = U.steps(t, SALES, 1); const sold = { v: Math.round(st.v ** 1.55), bump: st.bump }; const money = sold.v * 9;
    const screen = (w, h) => { if (t < PUB) { K.T('MY GUIDE', w / 2, 22, 16, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * pct / 100, 12, GREEN, 6); K.T(pct + '%', w / 2, 74, 16, GREEN); }
      else { K.T('SALES', w / 2, 22, 14, '#adb5bd', { spacing: 3 }); at(w / 2, 58, 1 + sold.bump * 0.2, () => K.T(String(sold.v), 0, 0, 34, GREEN, { glow: GREEN, blur: 10 })); } };
    U.laptop(600, fy - 150, screen); U.jar(820, fy - 150, Math.min(1, sold.v / 40));
    const typing = () => { const k = Math.sin(t * 22); M.sit('kai', 500, fy, S, t, { seat: fy - 100, lean: 16, handR: [632 + k * 6, fy - 168], handL: [612 - k * 6, fy - 166], elbow: -1, expr: 'determined', look: 0.4 }); };
    const click = () => { const r = M.smooth(prog(t, PUB - 0.4, PUB)) * (1 - M.smooth(prog(t, PUB + 0.2, PUB + 0.5))); M.sit('kai', 500, fy, S, t, { seat: fy - 100, lean: 16, handR: [632 + r * 40, fy - 168 - r * 40], handL: [612, fy - 166], elbow: -1, expr: 'hopeful', look: 0.4 }); };
    const watch = () => M.sit(t > SUIT ? 'kai2' : 'kai', 500, fy, S, t, { seat: fy - 100, lean: 8, handR: [620, fy - 170], handL: [600, fy - 168], elbow: -1, expr: 'happy', look: 0.4 });
    const cheer = () => M.celebrate('kai2', 470, fy, S, t, SUIT + 0.4);
    if (t < PUB - 0.4) typing(); else if (t < PUB + 0.6) M.transition(t, PUB - 0.4, 0.3, typing, click); else if (t < SUIT) M.transition(t, PUB + 0.5, 0.4, click, watch); else M.transition(t, SUIT, 0.45, watch, cheer);
    // each sale: a coin hops from the laptop into the jar and a +$9 floats up
    for (const s of SALES) { const k = prog(t, s, s + 0.5); if (k > 0 && k < 1) L.coin(lerp(680, 820, k), lerp(fy - 230, fy - 230 + 70 * k, k) - Math.sin(k * Math.PI) * 60, 10, k * 8); const f = prog(t, s, s + 0.9); if (f > 0 && f < 1 && s < 12) K.alpha(1 - f, () => K.T('+$9', 700, fy - 280 - f * 50, 30, GREEN, { glow: GREEN, blur: 10 })); }
    U.tag(y0, 'BUILDS', GREEN); U.counter(y0, 'EARNED', money, GREEN, sold.bump);
  } });
