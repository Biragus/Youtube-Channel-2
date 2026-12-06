// FOLLOW THROUGH. Kai addresses the ball, swings back slowly, through, and holds the finish. The ball flies and drops in.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, confetti, spot } = require('./lib');
const CUT = 6.8; const FY = 1380; const S = 1.0; const KX = 300; const BACK = 1.4; const HIT = 2.1; const IN = 4.4; const HOLE = 2100;
module.exports = makeShort(CUT, (t) => {
  const holed = t > IN; const f = prog(t, HIT, IN); const camX = lerp(540, HOLE - 300, M.smooth(prog(t, HIT + 0.2, IN - 0.4)));
  camera({ x: camX, y: lerp(1120, 1000, Math.sin(f * Math.PI)), z: lerp(1.05, 0.85, Math.sin(f * Math.PI)), shake: impact(t, IN, 6), t }, () => {
    BD.field(t, FY); D.mono('#24304a', 0.3);
    K.ctx().fillStyle = '#2b8a3e'; K.ctx().fillRect(-400, FY, HOLE + 1000, 900); line([[-400, FY], [HOLE + 600, FY]], '#51cf66', 6);
    card(HOLE - 24, FY - 4, 48, 14, '#0b0c10', 6); line([[HOLE, FY], [HOLE, FY - 300]], '#f1f3f5', 5); at(HOLE, FY - 300, 1, () => { K.ctx().fillStyle = '#e03131'; K.ctx().beginPath(); K.ctx().moveTo(0, 0); K.ctx().lineTo(90, 24 + Math.sin(t * 6) * 8); K.ctx().lineTo(0, 50); K.ctx().fill(); });
    K.alpha(Math.max(0, Math.min(1, (860 - ((HOLE - camX) * lerp(1.05, 0.85, Math.sin(f * Math.PI)) + 540)) / 80)), () => label('THE GOAL', HOLE, FY - 360, 30, '#ffffff', { spacing: 4 })); if (holed) spot(HOLE, FY - 100, 260, 'rgba(57,255,20,0.3)');
    // club angle: address down by the ball, slow backswing up behind, fast through, finish high over the shoulder
    const ang = t < 0.6 ? 80 : (t < BACK ? lerp(80, -120, M.smooth(prog(t, 0.6, BACK))) : (t < HIT ? lerp(-120, 85, M.smoother(prog(t, HIT - 0.25, HIT)) ) : lerp(85, -140, M.smooth(prog(t, HIT, HIT + 0.5)))));
    const lean = t < HIT ? (t < BACK ? lerp(24, 16, prog(t, 0.6, BACK)) : 20) : lerp(20, -6, prog(t, HIT, HIT + 0.5));
    const p = A.sideStand(KX, FY, S, t, { lean, crouch: t < HIT + 0.3 ? 16 : 6, stance: 1.6 }); const sh = [p.hip[0] + Math.sin(lean * Math.PI / 180) * 134 * S, p.hip[1] - Math.cos(lean * Math.PI / 180) * 134 * S];
    const at2 = (r) => [sh[0] + Math.cos(ang * Math.PI / 180) * r * S, sh[1] + Math.sin(ang * Math.PI / 180) * r * S];
    if (holed && t > IN + 0.3) M.celebrate('kai2', KX, FY, S, t, IN + 0.3);
    else { M.figure({ spec: 'kai', ...p, handL: at2(96), handR: at2(112), expr: 'determined' }); const h = at2(110); const e = at2(250); line([h, e], '#adb5bd', 6); card(e[0] - 4, e[1] - 6, 30, 14, '#495057', 4); }
    // the ball
    const bx0 = KX + 160; let b = [bx0, FY - 12];
    if (t > HIT) { const ff = Math.min(1, f); b = [lerp(bx0, HOLE, ff), lerp(FY - 12, FY + 4, ff) - Math.sin(ff * Math.PI) * 700]; if (holed) b = [HOLE, FY + 4]; }
    if (!holed) circle(b[0], b[1], 12, '#ffffff');
    if (holed) confetti(t, IN, HOLE, FY - 800, 300);
  });
  D.finish(t, { vignette: 0.55 });
  title(holed ? 'HOLE IN ONE.' : 'FOLLOW THROUGH.', holed ? GREEN : '#ffffff', 300, 80, holed ? GREEN : undefined);
});
