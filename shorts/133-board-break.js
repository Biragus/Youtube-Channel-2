// BREAK THROUGH. A board labelled FEAR on two blocks. Kai raises his hand and stops short. Breathes. Second strike: it snaps in two.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, RED, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 1.1; const KX = 380; const BX = 600; const BY = FY - 230; const T1 = 1.5; const T2 = 3.8;
module.exports = makeShort(CUT, (t) => {
  const broke = t > T2 + 0.18;
  const raise = (a) => M.smooth(prog(t, a - 0.7, a - 0.1)); const strike = (a) => M.smoother(prog(t, a, a + 0.18));
  camera({ x: 540, y: lerp(1150, 1180, prog(t, T2 - 0.6, T2)), z: lerp(1.05, 1.18, M.smooth(prog(t, T2 - 0.8, T2))) - (broke ? 0.12 * M.smooth(prog(t, T2 + 0.2, T2 + 0.8)) : 0), shake: impact(t, T2 + 0.18, 22) + impact(t, T1 + 0.15, 4), t }, () => {
    BD.gym(t, FY); D.mono('#272b3c', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    for (const bx of [BX - 110, BX + 110]) card(bx - 45, BY + 20, 90, FY - BY - 20, '#495057', 6, '#343a40', 4);
    if (broke) spot(BX, BY, 300, 'rgba(255,214,120,0.35)');
    const f = broke ? prog(t, T2 + 0.18, T2 + 1.2) : 0;
    for (const sd of [-1, 1]) at(BX + sd * (80 + f * 160), BY - (broke ? Math.sin(f * Math.PI) * 120 - f * f * 160 : 0), 1, () => { card(sd < 0 ? -80 : 0, -14, 80, 28, '#c9a77a', 4, '#8a5a3c', 3); }, broke ? sd * f * 1.6 : 0);
    if (!broke) label('FEAR', BX, BY + 2, 22, '#5c3d00', { spacing: 3 });
    // first try: stops just above the board. second: through it
    let hand; let lean = 4; let crouch = 0;
    if (t < T1 + 0.6) { const r = raise(T1); const s1 = M.smooth(prog(t, T1, T1 + 0.2)) * (1 - M.smooth(prog(t, T1 + 0.25, T1 + 0.6))); hand = [lerp(KX + 60, KX + 70, r) + s1 * 140, lerp(FY - 200, FY - 470, r) + s1 * 210]; lean = 4 + s1 * 16; }
    else if (t < T2 + 0.6) { const r = raise(T2); const s2 = strike(T2); hand = [lerp(KX + 60, KX + 70, r) + s2 * 160, lerp(FY - 200, FY - 470, r) + s2 * 300]; lean = 4 + s2 * 26 - r * 6; crouch = s2 * 34; }
    if (!broke || t < T2 + 0.6) A.work('kai', KX, FY, S, t, { handR: hand, handL: [KX + 40, FY - 260], lean, crouch, stance: 1.4, expr: t > T1 + 0.3 && t < T2 - 0.8 ? 'worried' : 'determined' });
    else M.celebrate('kai2', KX, FY, S, t, T2 + 0.6);
    if (broke) for (let i = 0; i < 10; i++) { const k = prog(t, T2 + 0.18, T2 + 0.8); K.alpha(1 - k, () => circle(BX + Math.cos(i) * k * 200, BY + Math.sin(i * 1.7) * k * 140, 6, '#c9a77a')); }
    if (broke) confetti(t, T2 + 0.5, BX, BY - 600, 300);
  });
  D.finish(t, { vignette: 0.55 });
  title(broke ? 'FEAR BREAKS.' : (t > T1 + 0.3 ? 'BREATHE. AGAIN.' : 'BREAK THROUGH.'), broke ? GREEN : '#ffffff', 300, 74, broke ? GREEN : undefined);
});
