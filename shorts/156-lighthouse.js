// BE THE LIGHT. A storm at sea, ships labelled CUSTOMERS lost in the dark. Kai climbs the lighthouse stairs and lights the lamp; the ships turn toward it.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const SC = require('./scene');
const { GREEN, GOLD, lerp, prog, at, card, line, circle } = K;
const { label, makeShort, title, camera, pill, confetti } = require('./lib');
const CUT = 6.8; const LX = 330; const BASE = 1440; const TOP = 760; const LIT = 3.9; const S = 0.55;
module.exports = makeShort(CUT, (t) => {
  SC.sky('#080b14', '#141a2a'); const lit = t > LIT; const c = K.ctx(); const beam = lit ? (t - LIT) * 1.6 : 0;
  camera({ x: 540, y: lerp(1220, 1080, M.smooth(prog(t, 0.5, LIT))), z: 1.0, t }, () => {
    SC.water(1300, t, '#0b2a4a');
    // ships: drift aimlessly, then steer toward the light
    [[820, 1250], [700, 1190], [900, 1160]].forEach(([x, y], i) => { const steer = lit ? M.smooth(prog(t, LIT + 0.3 + i * 0.3, LIT + 2.2 + i * 0.3)) : 0; const sx = x + Math.sin(t * 1.3 + i * 2) * 20 * (1 - steer) - steer * (x - 560) * 0.6; const sy = y + Math.sin(t * 2 + i) * 6;
      at(sx, sy, 0.7 + i * 0.1, () => { c.fillStyle = '#495057'; c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.lineTo(50, 30); c.lineTo(-50, 30); c.closePath(); c.fill(); line([[0, 0], [0, -90]], '#868e96', 4); c.fillStyle = '#ced4da'; c.beginPath(); c.moveTo(4, -86); c.lineTo(50, -20); c.lineTo(4, -20); c.closePath(); c.fill(); if (lit) circle(-40, 12, 5, '#ffd43b'); }, lit ? 0 : Math.sin(t * 2 + i) * 0.06); });
    K.alpha(lit ? 1 : 0.7, () => label('CUSTOMERS', 820, 1060, 24, lit ? GOLD : '#868e96', { spacing: 3 }));
    // the lighthouse in cutaway: stairs zig-zag up inside
    card(LX - 90, BASE - 40, 180, 80, '#2b3142', 6); c.fillStyle = '#ced4da'; c.beginPath(); c.moveTo(LX - 90, BASE - 40); c.lineTo(LX - 60, TOP); c.lineTo(LX + 60, TOP); c.lineTo(LX + 90, BASE - 40); c.closePath(); c.fill();
    for (let i = 0; i < 4; i++) card(LX - 80 + i * 10, BASE - 160 - i * 160, 160 - i * 20, 40, '#e03131', 0);
    c.fillStyle = '#1a1e28'; c.beginPath(); c.moveTo(LX - 62, BASE - 50); c.lineTo(LX - 40, TOP + 20); c.lineTo(LX + 40, TOP + 20); c.lineTo(LX + 62, BASE - 50); c.closePath(); c.fill();
    const steps = 6; for (let i = 0; i <= steps; i++) { const y = BASE - 60 - i * ((BASE - TOP - 80) / steps); line([[LX - 44 + i * 2, y], [LX + 44 - i * 2, y]], '#495057', 5); }
    card(LX - 70, TOP - 20, 140, 24, '#343a40', 4); card(LX - 50, TOP - 120, 100, 100, lit ? '#ffe8a3' : '#2b3142', 10, '#495057', 4); card(LX - 60, TOP - 140, 120, 24, '#343a40', 6);
    if (lit) { c.fillStyle = 'rgba(255,232,163,0.22)'; c.beginPath(); c.moveTo(LX, TOP - 70); c.lineTo(1300, TOP - 70 - 260 + Math.sin(beam) * 80); c.lineTo(1300, TOP - 70 + 260 + Math.sin(beam) * 80); c.closePath(); c.fill(); const g = c.createRadialGradient(LX, TOP - 70, 0, LX, TOP - 70, 260); g.addColorStop(0, 'rgba(255,232,163,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(LX - 260, TOP - 330, 520, 520); }
    // Kai climbs: walks across each landing, switching direction; at the top he reaches up to the lamp
    const k = Math.min(1, prog(t, 0.3, LIT - 0.4) * steps); const lvl = Math.min(steps - 1, Math.floor(prog(t, 0.3, LIT - 0.4) * steps)); const f = prog(t, 0.3, LIT - 0.4) * steps - lvl;
    const yA = BASE - 60 - lvl * ((BASE - TOP - 80) / steps); const yB = BASE - 60 - (lvl + 1) * ((BASE - TOP - 80) / steps); const dirR = lvl % 2 === 0;
    if (t < LIT - 0.4) { const x = dirR ? lerp(LX - 30, LX + 30, f) : lerp(LX + 30, LX - 30, f); const g = lerp(yA, yB, f); M.figure({ spec: 'kai', ...M.onGround(M.gait(0, f * 80, 0, S, 'walk', { profile: true, flip: !dirR }), () => g), hip: [x, g - 140 * S], expr: 'determined' }); }
    else if (!lit || t < LIT + 0.8) A.work('kai', LX - 20, TOP - 20, S, t, { handR: [LX + 4, TOP - 70], handL: [LX - 4, TOP - 60], expr: 'determined' });
    else M.celebrate('kai2', LX - 20, TOP - 20, S, t, LIT + 0.8, { height: 30 });
    if (!lit) SC.rainFx(t, 60);
    if (lit && t > LIT + 1.5) confetti(t, LIT + 1.5, 700, 800, 400);
  });
  title(lit ? 'BE THE LIGHT.' : 'THEY CAN\'T FIND YOU IN THE DARK.', lit ? GOLD : '#ffffff', 300, lit ? 84 : 48, lit ? GOLD : undefined);
});
