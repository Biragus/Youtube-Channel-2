// SAME MOUNTAIN. TWO CLIMBERS. Both climb. At the storm he turns around and walks back down; Kai leans into it and reaches the summit.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, lerp, prog, at, line, circle, rnd } = K;
const L = require('./lib');
const CUT = 21; const S = 0.5; const TURN = 8.0; const TOPT = 14.4; const PLANT = 15.0;
const BEATS = [[0, 'DAY 1'], [4, 'DAY 5'], [TURN, 'THE STORM'], [11.5, 'DAY 12'], [TOPT, 'SUMMIT']];
// the slope: from bottom left up to a peak on the right
const RISE = 300; const slopeF = (S0) => (x) => (x < 60 ? S0 : (x > 880 ? S0 - RISE : S0 - (x - 60) / 820 * RISE + Math.sin(x / 60) * 6));
const storm = (t) => M.smooth(prog(t, TURN - 1.2, TURN)) * (1 - M.smooth(prog(t, 12.5, 13.5)));
function mountain(S0, f) { const c = K.ctx(); c.fillStyle = '#2f3646'; c.beginPath(); c.moveTo(-300, S0 + 400); c.lineTo(-300, S0); for (let x = -300; x <= 1400; x += 20) c.lineTo(x, f(x)); c.lineTo(1400, S0 + 400); c.closePath(); c.fill();
  c.strokeStyle = '#e9ecef'; c.lineWidth = 8; c.beginPath(); for (let x = 640; x <= 1400; x += 20) x === 640 ? c.moveTo(x, f(x)) : c.lineTo(x, f(x)); c.stroke(); for (let i = 0; i < 14; i++) circle(100 + i * 60, f(100 + i * 60) + 30 + rnd(i) * 40, 6, 'rgba(0,0,0,0.25)'); }
module.exports = U.make({ cut: CUT, zoom: 1, head: ['SAME MOUNTAIN.', 'TWO CLIMBERS.', GREEN], beats: BEATS, lessonAt: 17.6, lesson: ['MOST TURN BACK.', 'THE TOP IS EMPTY.', GREEN],
  draw: (y0, t, fy) => {
    const S0 = y0 ? fy + 60 : fy + 90; const f = slopeF(S0); U.outdoor(y0, t, S0 + 400, { moon: true, moonX: 200, sky: '#0d1324', sky2: '#2a3048' }); const c = K.ctx(); c.save(); c.globalAlpha = 1; mountain(S0, f); c.restore(); D.mono('#26304a', 0.3 + storm(t) * 0.15);
    const camp = 470; D.shadow(camp, f(camp) + 4, 70, 0.4); c.fillStyle = '#e8590c'; c.beginPath(); c.moveTo(camp - 50, f(camp - 50)); c.lineTo(camp, f(camp) - 70); c.lineTo(camp + 50, f(camp + 50)); c.closePath(); c.fill(); D.glow(camp, f(camp) - 30, 60, 'rgba(255,200,120,0.4)');
    const pack = (r) => { if (r) D.grad(r.hip[0] - 40, r.hip[1] - 90, 30, 50, '#c2410c', '#7a2620', 8); };
    // position along the path: climbs from x 80 to the top at x 880
    const climbX = (tt) => lerp(80, 860, M.smooth(prog(tt, 0.3, TOPT)) * 0.35 + prog(tt, 0.3, TOPT) * 0.65);
    if (!y0) { const xTurn = climbX(TURN); let p;
      if (t < TURN) p = M.onGround(M.gait(80, climbX(t) - 80, 0, S, 'walk', { profile: true, lean: 14, stride: 80 }), f);
      else { const back = M.smooth(prog(t, TURN + 0.4, 13)) * (xTurn - 140); p = M.onGround(M.gait(80, -(xTurn - back - 80) * 0 + back, 0, S, 'walk', { profile: true, flip: true, stride: 80 }), f); p = { ...p, hip: [xTurn - back, p.hip[1]], footL: [xTurn - back + (p.footL[0] - p.hip[0]), p.footL[1]], footR: [xTurn - back + (p.footR[0] - p.hip[0]), p.footR[1]] }; p = M.onGround({ ...p, ground: 0, hip: [p.hip[0], -140 * S], footL: [p.footL[0], 0], footR: [p.footR[0], 0] }, f); }
      if (t > TURN && t < TURN + 0.4) p = M.onGround({ hip: [xTurn, -140 * S], ground: 0, s: S, footL: [xTurn - 20, 0], footR: [xTurn + 20, 0], profile: true, flip: t > TURN + 0.2, lean: 0 }, f);
      M.figure({ spec: U.him, ...p, expr: t > TURN - 1 ? 'sad' : 'determined' });
      U.tag(y0, t > TURN ? 'TURNED BACK' : 'CLIMBING', '#ff8787'); U.counter(y0, 'ALTITUDE', Math.round(Math.max(0, S0 - f(t > TURN ? p.hip[0] : climbX(t))) * 10) + ' M', '#ff8787');
    } else {
      const x = climbX(Math.min(t, TOPT)); const top = 860; const flagUp = M.smooth(prog(t, PLANT - 0.3, PLANT));
      if (t < TOPT) M.figure({ spec: 'kai', ...M.onGround(M.gait(80, x - 80, 0, S, 'walk', { profile: true, lean: 14 + storm(t) * 16, stride: 80 }), f), expr: 'determined' });
      else if (t < PLANT + 0.4) A.work('kai', top - 40, f(top - 40), S, t, { handR: [top + 10, f(top) - 120 + flagUp * 60], handL: [top, f(top) - 100 + flagUp * 60], lean: 10 + flagUp * 14, crouch: flagUp * 20, expr: 'determined' });
      else M.celebrate('kai2', top - 40, f(top - 40), S, t, PLANT + 0.4);
      if (t > TOPT) { const fx = top + 10; const fyb = f(top) - (1 - flagUp) * 60; line([[fx, fyb + 20], [fx, fyb - 170]], '#ced4da', 6); at(fx, fyb - 170, 1, () => { c.fillStyle = GREEN; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(50, 12 + Math.sin(t * 9) * 8, 90, 6); c.lineTo(90, 50); c.quadraticCurveTo(50, 56 + Math.sin(t * 9 + 1) * 8, 0, 50); c.closePath(); c.fill(); }); }
      if (t > PLANT) { D.glow(top, f(top) - 120, 260, 'rgba(255,214,120,0.3)'); L.confetti(t, PLANT, top - 80, f(top) - 600, 300); }
      U.tag(y0, t > PLANT ? 'SUMMIT' : 'KEEPS CLIMBING', GREEN); U.counter(y0, 'ALTITUDE', Math.round((S0 - f(x)) * 10) + ' M', GREEN); }
    // snow and wind in the storm
    const st = storm(t); if (st > 0) K.alpha(st, () => { for (let i = 0; i < 70; i++) { const sx = ((rnd(i) * 1400 - t * 600) % 1400 + 1400) % 1400 - 200; const sy = S0 - 520 + ((rnd(i + 5) * 700 + t * 140) % 700); line([[sx, sy], [sx + 30, sy - 4]], 'rgba(230,240,255,0.7)', 3); } });
  } });
