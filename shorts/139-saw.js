// CUT THROUGH. A log labelled PROCRASTINATION. Kai saws, stroke after stroke, the cut creeps down; the log splits and drops.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 1.0; const KX = 280; const LX = 620; const LY = FY - 210; const DONE = 5.0;
module.exports = makeShort(CUT, (t) => {
  const depth = Math.min(1, prog(t, 0.4, DONE)); const split = t > DONE; const st = Math.sin(t * 9);
  camera({ x: 560, y: 1120, z: 1.06, shake: impact(t, DONE, 14), t }, () => {
    BD.country(t, FY); D.mono('#2a2a40', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    for (const sx of [LX - 170, LX + 170]) { line([[sx - 60, FY], [sx, LY + 70]], '#6b4a2f', 12); line([[sx + 60, FY], [sx, LY + 70]], '#6b4a2f', 12); }
    const f = split ? prog(t, DONE, DONE + 0.7) : 0;
    for (const sd of [-1, 1]) at(LX + sd * (6 + f * 30), LY + (split ? f * f * 300 : 0), 1, () => { card(sd < 0 ? -260 : 0, -60, 260, 120, '#8a5a3c', 18, '#5c3d24', 4); circle(sd * 260, 0, 58, '#c9a77a'); circle(sd * 260, 0, 30, '#b08a5c'); }, split ? sd * f * 0.5 : 0);
    if (!split) { label('PROCRASTINATION', LX + 40, LY - 90, 22, '#d9b38c', { spacing: 2 }); card(LX - 3, LY - 60, 6, 120 * depth, '#140c06', 0); }
    // two hands on the saw handle, pushing and pulling along the cut; the body rocks with each stroke
    const hx = LX - 175 + st * 60; const hy = LY - 66 + depth * 120;
    if (split) M.celebrate('kai2', KX, FY, S, t, DONE + 0.2);
    else { A.work('kai', KX + st * 10, FY, S, t, { lean: 22 + st * 6, crouch: 26, stance: 1.5, handR: [hx, hy], handL: [hx - 16, hy + 14], expr: 'determined' }); line([[hx, hy + 4], [hx + 300, hy + 14]], '#adb5bd', 12); for (let i = 0; i < 12; i++) line([[hx + 40 + i * 22, hy + 18], [hx + 50 + i * 22, hy + 28]], '#868e96', 3);
      for (let i = 0; i < 6; i++) { const k = ((t * 3 + i / 6) % 1); circle(LX + (rnd(i) - 0.5) * 60, LY + 60 * depth + k * (FY - LY), 4, '#d9b38c'); } }
    if (split) confetti(t, DONE + 0.2, LX, LY - 500, 300);
  });
  K.at(540, 420, 1, () => pill(split ? 'DONE' : `${Math.round(depth * 100)}% THROUGH`, 0, 0, 30, split ? GREEN : '#ffffff', { border: split ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(split ? 'CUT THROUGH IT.' : 'ONE STROKE AT A TIME.', split ? GREEN : '#ffffff', 300, 66, split ? GREEN : undefined);
});
