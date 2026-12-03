// ONE PLANK AT A TIME. A river between Kai and the city. He carries planks (SKILL, PRACTICE, PATIENCE...), lays each one, steps forward, and crosses.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1300; const S = 0.72; const B0 = 300; const B1 = 820; const PW = 104; const NP = 5; const PER = 0.95; const T0 = 0.4; const DONE = T0 + NP * PER; const WORDS = ['SKILL', 'PRACTICE', 'PATIENCE', 'FEEDBACK', 'SHIPPING'];
module.exports = makeShort(CUT, (t) => {
  SC.sky('#0f1626', '#24304a'); SC.stars(30, 4); const n = Math.min(NP, Math.max(0, Math.floor((t - T0) / PER))); const ph = ((t - T0) / PER) % 1; const crossed = t > DONE + 0.2;
  camera({ x: 620, y: 1200, z: 1.25, t }, () => {
    SC.skyline(FY - 80, B1 + 40, 1500, '#1b2236', 21, crossed ? 0.65 : 0.25); K.alpha(prog(t, 0.2, 0.6), () => label('THE CITY', 840, FY - 420, 26, crossed ? GOLD : '#ced4da', { spacing: 4 }));
    card(-300, FY, B0 + 300, 800, '#1f2a1e', 6); card(B1, FY, 800, 800, '#1f2a1e', 6); SC.water(FY + 50, t, '#0d3b66');
    // laid planks
    for (let i = 0; i < n; i++) { card(B0 + i * PW + 2, FY - 6, PW - 4, 20, '#c9a77a', 3, '#8a5a3c', 2); label(WORDS[i], B0 + i * PW + PW / 2, FY + 40, 13, '#e9ecef', { spacing: 1 }); }
    // Kai stands at the end of the bridge, bends to lay the next plank, then steps onto it
    const edge = B0 + n * PW; const lay = ph < 0.6; const kx = edge - 40 + (lay ? 0 : M.smooth((ph - 0.6) / 0.4) * PW);
    if (crossed) { spot(B1 + 80, FY - 200, 260, 'rgba(57,255,20,0.25)'); M.celebrate('kai2', B1 + 30, FY, S, t, DONE + 0.2); confetti(t, DONE + 0.2, 800, 700, 300); }
    else if (n >= NP) M.figure({ spec: 'kai', ...M.gait(edge - 40, M.smooth(prog(t, DONE - 0.6, DONE + 0.2)) * 110, FY, S, 'walk', { profile: true }), expr: 'happy' });
    else if (lay) { const b = Math.sin((ph / 0.6) * Math.PI); const r = A.work('kai', kx, FY, S, t, { crouch: b * 60, lean: b * 46, handR: [kx + 60 + b * 50, FY - 150 + b * 120], handL: [kx + 40 + b * 50, FY - 140 + b * 120], expr: 'determined' }); card(r.handR[0] - 20, r.handR[1] - 8, PW - 4, 18, '#c9a77a', 3); }
    else M.figure({ spec: 'kai', ...M.gait(edge - 40, M.smooth((ph - 0.6) / 0.4) * PW, FY, S, 'walk', { profile: true }), expr: 'determined' });
  });
  K.at(540, 430, 1, () => pill(crossed ? 'CROSSED' : `PLANKS: ${n} / ${NP}`, 0, 0, 30, crossed ? GREEN : '#ffffff', { border: crossed ? GREEN : undefined }));
  title(crossed ? 'YOU BUILT YOUR WAY OVER.' : 'ONE PLANK AT A TIME.', crossed ? GREEN : '#ffffff', 300, 60, crossed ? GREEN : undefined);
});
