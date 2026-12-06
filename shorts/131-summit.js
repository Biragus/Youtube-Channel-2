// THE TOP IS QUIET. Kai climbs the mountain path step by step, flag on his shoulder. At the top there is nobody; he plants the flag.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, line, circle } = K;
const { dark, makeShort, title, camera, impact, confetti, spot } = require('./lib');
const CUT = 6.8; const S = 0.7; const X0 = 120; const X1 = 900; const TOPAT = 4.6; const PLANT = 5.1;
const slope = (x) => (x < 140 ? 1500 : (x > 880 ? 820 : lerp(1500, 820, (x - 140) / 740) + Math.sin(x / 70) * 14));
module.exports = makeShort(CUT, (t) => {
  dark(800); const c = K.ctx(); const x = lerp(X0, X1 - 80, M.smooth(prog(t, 0.2, TOPAT)) * 0.4 + prog(t, 0.2, TOPAT) * 0.6); const top = t > TOPAT;
  camera({ x: lerp(500, 640, prog(t, 0, TOPAT)), y: lerp(1260, 1020, M.smooth(prog(t, 0, TOPAT))), z: 1.0, shake: impact(t, PLANT, 8), t }, () => {
    for (let i = 0; i < 60; i++) circle((i * 97) % 1300, (i * 53) % 700 + 150, 2, 'rgba(255,255,255,0.35)');
    c.fillStyle = '#141823'; c.beginPath(); c.moveTo(-300, 1500); for (let xx = -300; xx <= 1400; xx += 20) c.lineTo(xx, slope(xx)); c.lineTo(1400, 2400); c.lineTo(-300, 2400); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 4; c.beginPath(); for (let xx = -300; xx <= 1400; xx += 20) xx === -300 ? c.moveTo(xx, slope(xx)) : c.lineTo(xx, slope(xx)); c.stroke();
    const fx = 860; const fy = slope(fx); const planted = t > PLANT;
    const flag = (bx, by, up) => { line([[bx, by], [bx, by - 300]], '#ced4da', 7); at(bx, by - 300, 1, () => { c.fillStyle = GREEN; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(70, 20 + Math.sin(t * 8) * 12, 130, 6); c.lineTo(130, 70); c.quadraticCurveTo(70, 80 + Math.sin(t * 8 + 1) * 12, 0, 72); c.closePath(); c.fill(); K.T('$', 60, 38, 36, '#0d1018'); }); };
    if (!top) { const p = M.onGround(M.gait(X0, x - X0, 0, S, 'walk', { profile: true, lean: 10, stride: 110 }), slope); const r = M.figure({ spec: 'kai', ...p, handR: [x + 20, slope(x) - 190], handL: [x + 10, slope(x) - 170], expr: 'determined' }); line([[r.handR[0] - 30, r.handR[1] + 90], [r.handR[0] + 40, r.handR[1] - 170]], '#ced4da', 7); }
    else if (!planted) { const k = M.smooth(prog(t, TOPAT, PLANT)); const r = A.work('kai', fx - 70, fy, S, t, { lean: 16 * k, crouch: 24 * k, handR: [fx - 6, fy - 210 + 120 * k], handL: [fx - 6, fy - 180 + 120 * k], expr: 'determined' }); line([[fx, fy - 90 + 90 * k + 30], [fx, fy - 390 + 90 * k + 30]], '#ced4da', 7); }
    else { flag(fx, fy, 1); spot(fx, fy - 200, 300, 'rgba(57,255,20,0.2)'); M.celebrate('kai2', fx - 110, fy, S, t, PLANT + 0.3); confetti(t, PLANT + 0.2, fx - 60, fy - 700, 300); }
  });
  D.finish(t, { vignette: 0.55 });
  title(t > PLANT ? 'THE TOP IS QUIET.' : 'KEEP CLIMBING.', t > PLANT ? GREEN : '#ffffff', 300, 72, t > PLANT ? GREEN : undefined);
});
