// NAIL BY NAIL. Kai hammers; each nail adds a beam. The frame of a house rises behind him. Roof on: HOME.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 0.85; const KX = 300; const P = 0.55; const DONE = 5.2;
const BEAMS = [[[560, FY], [560, FY - 420]], [[900, FY], [900, FY - 420]], [[560, FY - 420], [900, FY - 420]], [[730, FY], [730, FY - 420]], [[560, FY - 210], [900, FY - 210]], [[540, FY - 420], [730, FY - 600]], [[730, FY - 600], [920, FY - 420]], [[560, FY], [900, FY - 420]]];
module.exports = makeShort(CUT, (t) => {
  const hits = Math.max(0, Math.floor((t - 0.3 + P * 0.38) / P)); const n = Math.min(BEAMS.length, Math.floor(prog(t, 0.3, DONE) * BEAMS.length)); const done = t > DONE;
  camera({ x: 600, y: 1140, z: 1.0, shake: impact(t, 0.3 + (hits - 1) * P + P * 0.62, 3, 0.15), t }, () => {
    BD.country(t, FY); D.mono('#2a2a40', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4); if (done) spot(730, FY - 300, 380, 'rgba(242,193,78,0.3)');
    for (let i = 0; i < n; i++) { const [a, b] = BEAMS[i]; const k = i === n - 1 && !done ? prog((t - 0.3) / (DONE - 0.3) * BEAMS.length, n - 1, n - 0.6) : 1; line([a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]], done ? '#e0a92e' : '#c9a77a', 18); }
    if (done) { K.ctx().fillStyle = 'rgba(224,169,46,0.25)'; K.ctx().beginPath(); K.ctx().moveTo(540, FY - 420); K.ctx().lineTo(730, FY - 600); K.ctx().lineTo(920, FY - 420); K.ctx().fill(); label('HOME', 730, FY - 300, 48, GOLD, { spacing: 8, glow: GOLD }); }
    card(380, FY - 160, 200, 30, '#8a5a3c', 4); // the workbench plank he nails
    if (done) { M.celebrate('kai2', KX, FY, S, t, DONE + 0.1); confetti(t, DONE, 730, FY - 1000, 400); }
    else { const r = A.chop('kai', KX, FY, S, t, { tool: 'hammer', period: P, t0: 0.3, low: 52, len: 120, expr: 'determined' }); if (r.impact) for (let i = 0; i < 5; i++) circle(r.head[0] + Math.cos(i * 1.3) * 26, r.head[1] + Math.sin(i * 1.3) * 16, 4, '#ffd43b'); }
  });
  K.at(540, 430, 1, () => pill(done ? 'BUILT' : `NAILS: ${hits * 12}`, 0, 0, 30, done ? GOLD : '#ffffff', { border: done ? GOLD : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(done ? 'NAIL BY NAIL.' : 'ONE NAIL AT A TIME.', done ? GOLD : '#ffffff', 300, 70, done ? GOLD : undefined);
});
