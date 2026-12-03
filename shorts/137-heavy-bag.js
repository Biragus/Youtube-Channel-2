// REPS. Jab, cross, jab, cross. The bag swings, the count climbs to 10,000. The last punch splits the bag labelled FEAR.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, impact, pill, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 1.0; const KX = 330; const BXc = 640; const P = 0.36; const LAST = 5.0;
module.exports = makeShort(CUT, (t) => {
 const n = Math.floor(t / P); const u = (t / P) % 1; const burst = t > LAST + 0.1; const count = Math.floor(lerp(1, 10000, prog(t, 0.3, LAST) ** 3));
  const hitT = (i) => i * P + P * 0.35; let swing = 0; for (let i = Math.max(0, n - 4); i <= n; i++) if (t > hitT(i)) swing += Math.sin((t - hitT(i)) * 10) * Math.exp(-(t - hitT(i)) * 4) * 0.06;
  camera({ x: 540, y: 1110, z: 1.06, shake: impact(t, LAST + 0.1, 20), t }, () => {
    BD.gym(t, FY); D.mono('#272b3c', 0.3);
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4); line([[BXc - 160, 560], [BXc + 160, 560]], '#495057', 14);
    if (!burst) at(BXc, 560, 1, () => { line([[0, 0], [0, 160]], '#adb5bd', 4); card(-70, 160, 140, 420, '#7a2e07', 40, '#4a1c04', 4); label('FEAR', 0, 370, 30, '#ffd8a8', { spacing: 3 }); }, swing);
    else { const k = prog(t, LAST + 0.1, LAST + 1.2); for (let i = 0; i < 40; i++) circle(BXc + (rnd(i) - 0.5) * 300 * k, 900 + rnd(i + 5) * 300 * k + k * k * 400, 7, '#d9b38c'); for (const sd of [-1, 1]) at(BXc + sd * k * 220, 900 + k * k * 500, 1, () => card(-70, -200, 70, 400, '#7a2e07', 30), sd * k * 1.4); spot(BXc, 900, 300 * k, 'rgba(255,214,120,0.3)'); }
    // a guard, then one hand snaps out to the bag and back: alternating hands
    const near = n % 2 === 0; const ext = u < 0.35 ? M.smooth(u / 0.35) : 1 - M.smooth((u - 0.35) / 0.5); const sh = FY - 150 * S - 130 * S;
    const guard = (sd) => [KX + 60 + sd * 10, sh - 10 + sd * 6]; const hitP = [BXc - 80, sh + 30];
    const hR = near && !burst ? [lerp(guard(1)[0], hitP[0], ext), lerp(guard(1)[1], hitP[1], ext)] : guard(1); const hL = !near && !burst ? [lerp(guard(-1)[0], hitP[0], ext), lerp(guard(-1)[1], hitP[1] - 10, ext)] : guard(-1);
    if (burst) M.celebrate('kai2', KX, FY, S, t, LAST + 0.4); else A.work(t > LAST - 1.5 ? 'kai2' : 'kai', KX + ext * 12, FY, S, t, { lean: 8 + ext * 10, crouch: 16, stance: 1.5, handR: hR, handL: hL, expr: 'determined' });
    if (burst) confetti(t, LAST + 0.3, BXc, 400, 300);
  });
  K.at(540, 420, 1, () => pill(`REPS: ${count.toLocaleString('en-US')}`, 0, 0, 32, burst ? GREEN : '#ffffff', { border: burst ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(burst ? 'REPS BEAT FEAR.' : 'ONE MORE REP.', burst ? GREEN : '#ffffff', 300, 74, burst ? GREEN : undefined);
});
