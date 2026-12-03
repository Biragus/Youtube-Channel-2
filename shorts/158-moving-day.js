// ONE BOX AT A TIME. From a cramped flat (RENT DUE) to his own house: Kai carries box after box across the street. The last box in, the lights come on.
const K = require('../engine/kit'); const M = require('../engine/motion'); const SC = require('./scene');
const { GREEN, GOLD, RED, lerp, prog, at, card, line } = K;
const { label, makeShort, title, camera, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1360; const S = 0.7; const A0 = 230; const H1 = 780; const TRIP = 1.25; const TRIPS = 4; const DONE = 0.3 + TRIPS * TRIP;
module.exports = makeShort(CUT, (t) => {
  SC.sky('#0f1626', '#26304a'); SC.stars(30, 2); const tr = Math.max(0, (t - 0.3) / TRIP); const n = Math.min(TRIPS, Math.floor(tr)); const ph = tr - Math.floor(tr); const done = t > DONE;
  camera({ x: 540, y: 1220, z: 1.18, t }, () => {
    SC.street(FY);
    // the old flat: narrow, one dim window, a red notice
    card(A0 - 110, FY - 430, 220, 430, '#262a33', 4); card(A0 - 60, FY - 360, 120, 90, '#3a3f4d', 4); card(A0 - 36, FY - 130, 72, 130, '#3b2a20', 4); card(A0 - 64, FY - 250, 128, 44, '#3b1f1f', 6, RED, 3); label('RENT DUE', A0, FY - 228, 18, '#ff8787', { spacing: 2 });
    // the new house; boxes stack up by its door
    SC.house(H1, FY, 250, 230, '#2f2b24', '#3b2a20', { win: done ? '#ffe8a3' : '#1a1e28', door: done ? '#ffe8a3' : '#5c3d24' }); if (done) spot(H1, FY - 150, 320, 'rgba(255,232,163,0.35)');
    for (let i = 0; i < Math.min(n, TRIPS); i++) card(H1 - 200 + (i % 2) * 6, FY - 60 - i * 58, 90, 58, '#c9a77a', 6, '#8a5a3c', 3);
    if (done) { label('HOME', H1, FY - 450, 44, GOLD, { spacing: 8, glow: GOLD }); M.celebrate('kai2', H1 - 300, FY, S, t, DONE + 0.1); confetti(t, DONE, H1, 700, 300); }
    else { // carry to the right, walk back empty
      const going = ph < 0.6; const k = going ? M.smooth(ph / 0.6) : M.smooth((ph - 0.6) / 0.4); const x0 = A0 + 120; const x1 = H1 - 260; const x = going ? lerp(x0, x1, k) : lerp(x1, x0, k);
      const p = M.gait(going ? x0 : x1, Math.abs(x - (going ? x0 : x1)), FY, S, 'walk', { profile: true, flip: !going, stride: 90 }); p.hip = [x, p.hip[1]];
      const r = M.figure({ spec: 'kai', ...p, handR: going ? [x + 50, FY - 170] : undefined, handL: going ? [x + 30, FY - 160] : undefined, lean: going ? 8 : 3, expr: going ? 'determined' : 'neutral' }); if (going) card(x + 10, FY - 230, 90, 70, '#c9a77a', 6, '#8a5a3c', 3); }
  });
  K.at(540, 430, 1, () => pill(done ? 'MOVED IN' : `BOX ${Math.min(TRIPS, n + 1)} / ${TRIPS}`, 0, 0, 30, done ? GOLD : '#ffffff', { border: done ? GOLD : undefined }));
  title(done ? 'ONE BOX AT A TIME.' : 'FROM RENT TO OWN.', done ? GOLD : '#ffffff', 300, 70, done ? GOLD : undefined);
});
