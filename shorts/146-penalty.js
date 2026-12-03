// THE SHOT YOU DON'T TAKE. A goal, a keeper labelled FEAR. Kai places the ball, steps back, runs up, swings the leg through. Top corner.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, impact, confetti, spot, npc } = require('./lib');
const CUT = 6.8; const FY = 1420; const S = 0.95; const BALL = 430; const RUN = 2.0; const KICK = 2.9; const GOAL = 3.5; const GX = 760;
module.exports = makeShort(CUT, (t) => {
 const scored = t > GOAL; const c = K.ctx();
  camera({ x: lerp(500, 600, prog(t, KICK, GOAL)), y: 1120, z: 1.0, shake: impact(t, GOAL, 12), t }, () => {
    BD.stadium(t, FY); D.mono('#22304a', 0.3);
    line([[-100, FY], [1200, FY]], 'rgba(255,255,255,0.15)', 4);
    // the goal seen from the side: post, crossbar, net
    line([[GX, FY], [GX, FY - 420]], '#f1f3f5', 10); line([[GX, FY - 420], [GX + 160, FY - 420]], '#f1f3f5', 10); for (let i = 0; i < 8; i++) line([[GX + i * 20, FY - 420], [GX + 160, FY - 420 + i * 60]], 'rgba(255,255,255,0.25)', 2);
    if (scored) spot(GX + 60, FY - 340, 240, 'rgba(57,255,20,0.3)');
    const dive = M.smooth(prog(t, KICK + 0.15, GOAL)); M.figure({ spec: npc('#e03131'), ...M.stand(GX + 40, FY, 0.85, t, {}), hip: [GX + 40 - dive * 20, FY - 128 + dive * 40], lean: -dive * 60, profile: true, flip: true, armL: [lerp(30, -150, dive), 6], armR: [lerp(30, -150, dive), 6], expr: scored ? 'shock' : 'smug' }); label('FEAR', GX + 40, FY - 470, 26, '#ff8787', { spacing: 3 });
    // run-up, plant foot beside the ball, kicking leg swings through
    let ballP = [BALL + 60, FY - 26];
    if (t < RUN) A.work('kai', BALL - 180, FY, S, t, { expr: 'determined', armL: [10, 8], armR: [10, 8] });
    else if (t < KICK) { const d = M.smooth(prog(t, RUN, KICK)) * 190; M.figure({ spec: 'kai', ...M.gait(BALL - 180, d, FY, S, 'run', { profile: true }), expr: 'determined' }); }
    else if (t < KICK + 0.6) { const k = M.smoother(prog(t, KICK - 0.05, KICK + 0.25)); const x = BALL + 10; M.figure({ spec: 'kai', hip: [x, FY - 140 * S], ground: FY, s: S, profile: true, lean: lerp(-4, -16, k), footL: [x + 10, FY], footR: [x + lerp(-120, 140, k), FY - lerp(30, 90, k)], armL: [lerp(-30, 60, k), 10], armR: [lerp(40, -60, k), 10], expr: 'determined' }); }
    else M.celebrate(t > GOAL + 0.4 ? 'kai2' : 'kai', BALL + 40, FY, S, t, GOAL + 0.1);
    if (t > KICK) { const f = prog(t, KICK, GOAL); ballP = f < 1 ? [lerp(BALL + 60, GX + 120, f), lerp(FY - 26, FY - 370, f) - Math.sin(f * Math.PI) * 120] : [GX + 130, lerp(FY - 370, FY - 30, prog(t, GOAL, GOAL + 0.5))]; }
    at(ballP[0], ballP[1], 1, () => { circle(0, 0, 26, '#f8f9fa'); K.ctx().rotate(t * (t > KICK ? 12 : 0)); circle(0, 0, 9, '#212529'); for (let i = 0; i < 5; i++) circle(Math.cos(i * 1.26) * 18, Math.sin(i * 1.26) * 18, 5, '#212529'); });
    if (scored) confetti(t, GOAL, GX, FY - 900, 300);
  });
  D.finish(t, { vignette: 0.55 });
  title(scored ? 'TAKE THE SHOT.' : 'YOU MISS EVERY SHOT YOU DON\'T TAKE.', scored ? GREEN : '#ffffff', 300, scored ? 84 : 44, scored ? GREEN : undefined);
});
