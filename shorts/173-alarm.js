// SAME ALARM. THREE MORNINGS. 6:00. One hits snooze until 9:30, one lies in bed scrolling, Kai gets up and builds.
// Then a year of mornings: the counters show what each morning turned into.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, RED, lerp, prog, at, line, circle } = K;
const L = require('./lib');
const CUT = 20; const S = 0.66; const UP = 1.6; const YEAR = 9;
const BEATS = [[0, '6:00 AM'], [4, '7:30 AM'], [YEAR, '365 MORNINGS LATER']];
const P = (col, hair) => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: 'tee', color: col }, pants: '#2b2f3a', shoes: '#e5e5e5' });
const clockAt = (t, stop) => { const m = Math.min(stop, Math.floor(lerp(0, 210, prog(t, 0, 8.5)))); return `${6 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
// a bed with someone in it: blanket, pillow, head; armOut reaches for the clock
function bed(x, GY, t, spec, o = {}) { D.shadow(x + 160, GY + 4, 220, 0.45); D.grad(x, GY - 90, 340, 40, '#6b4a2f', '#3b2a20', 6); D.grad(x - 6, GY - 160, 26, 160, '#5c3d24', '#3b2a20', 6); D.grad(x + 4, GY - 120, 90, 34, '#e9ecef', '#adb5bd', 14);
  if (o.sitUp) { M.sit(spec, x + 70, GY - 90, S, t, { seat: GY - 120, lean: -4, tilt: 16, handR: [x + 120, GY - 220], handL: [x + 110, GY - 206], elbow: -1, prop: 'phone', expr: 'neutral', look: 0.5 }); D.glow(x + 124, GY - 230, 60, 'rgba(120,190,255,0.4)'); D.grad(x + 40, GY - 118, 300, 40, '#4263eb', '#2b3fa8', 16); return; }
  if (spec) at(x + 50, GY - 128, 0.62, () => K.head(spec, 0, 0, 1, o.expr ?? 'tired', 0), -1.3);
  D.grad(x + 70, GY - 128 - Math.sin(t * 1.6) * 3, 270, 46, o.blanket ?? '#4263eb', '#2b3fa8', 18);
  if (o.reach) { const [hx, hy] = o.reach; line([[x + 90, GY - 110], [hx, hy]], '#495057', 18); circle(hx, hy, 11, '#111114'); } }
function clock(x, GY, str, ring, col = '#ff3b3b') { D.grad(x - 50, GY - 110, 100, 110, '#5c3d24', '#3b2a20', 6); D.grad(x - 44, GY - 150, 88, 40, '#111114', '#000000', 8); K.T(str, x, GY - 130, 22, ring ? '#ffffff' : col, { mono: true, glow: col, blur: 10 }); if (ring) for (const sd of [-1, 1]) line([[x + sd * 52, GY - 150], [x + sd * 66, GY - 166]], '#ffd43b', 4); }
module.exports = U.makeN({ n: 3, cut: CUT, head: ['SAME ALARM.', 'THREE MORNINGS.', GREEN], beats: BEATS, lessonAt: 16.8, lesson: ['WIN THE MORNING.', 'WIN THE YEAR.', GREEN],
  draw: (i, t, GY, w) => {
    U.laneBg(w, { wall: ['#2e3044', '#2e3044', '#2e3a30'][i], sky: t > 4 ? '#3b5a8a' : '#0e1a36', sky2: t > 4 ? '#e8a87c' : '#1d2a4a', wx: w - 260 }); D.mono(['#24304a', '#2a2440', '#22302a'][i], 0.3);
    const x = 140; const cx = x + 400; const ringing = t < 8.5 && ((t * 3) % 1) < 0.6;
    if (i === 0) { // snooze: hand slaps the clock, back under the blanket, again
      const ph = (t % 1.6) / 1.6; const slap = ph > 0.7 ? Math.sin((ph - 0.7) / 0.3 * Math.PI) : 0; bed(x, GY, t, P('#868e96', 'short'), { reach: slap > 0.05 ? [lerp(x + 300, cx - 10, slap), GY - 150 - slap * 10] : null, expr: 'sleep' });
      clock(cx, GY, t < YEAR ? clockAt(t, 210) : '9:30', ringing && slap < 0.3); U.tagN('SNOOZES', '#ff8787'); U.counterN(t < YEAR ? 'SNOOZES' : 'BUILT IN A YEAR', t < YEAR ? String(Math.floor(t / 1.6)) : '$0', '#ff8787'); return; }
    if (i === 1) { bed(x, GY, t, P('#9c36b5', 'bun'), { sitUp: true, blanket: '#9c36b5' }); clock(cx, GY, t < YEAR ? clockAt(t, 210) : '9:30', false);
      U.tagN('SCROLLS IN BED', '#da77f2'); U.counterN(t < YEAR ? 'SCROLLED' : 'BUILT IN A YEAR', t < YEAR ? Math.round(prog(t, 0, 8) * 140) + ' MIN' : '$0', '#da77f2'); return; }
    // Kai: switches the alarm off, gets up, walks to his desk, works; a year later, money
    const dx = cx + 160; U.desk(dx, GY, 260); U.chair(dx - 20, GY); clock(cx, GY, t < UP ? '6:00' : clockAt(t, 90), t < 0.8 && ringing, GREEN);
    const sales = t < YEAR ? 0 : Math.round(lerp(0, 1100, M.smooth(prog(t, YEAR, 15)))); U.laptop(dx + 40, GY - 150, (sw) => { if (t < YEAR) { K.T('BUILDING', sw / 2, 30, 14, '#e9ecef', { spacing: 2 }); K.card(14, 50, 122 * Math.min(1, prog(t, 3, 8.5)), 12, GREEN, 6); } else { K.T('SALES', sw / 2, 22, 14, '#adb5bd', { spacing: 3 }); K.T(String(sales), sw / 2, 58, 34, GREEN, { glow: GREEN, blur: 10 }); } });
    if (t < UP) bed(x, GY, t, 'kai', { reach: t > 0.6 ? [lerp(x + 300, cx - 10, M.smooth(prog(t, 0.6, 1.0))), GY - 150] : null, expr: 'determined', blanket: '#2f9e44' });
    else { bed(x, GY, t, null, { blanket: '#2f9e44' }); const walkK = M.smooth(prog(t, UP + 0.4, 3.0)); const wx = lerp(x + 240, dx - 30, walkK);
      if (t < UP + 0.4) K.alpha(prog(t, UP, UP + 0.4), () => A.work('kai', x + 240, GY, S, t, { expr: 'determined' }));
      else if (t < 3.0) M.walk('kai', wx, GY, S, { expr: 'determined' });
      else if (t < 15) { const k = Math.sin(t * 20); M.transition(t, 3.0, 0.4, () => A.work('kai', dx - 30, GY, S, t, { expr: 'determined' }), () => M.sit(t > YEAR + 2 ? 'kai2' : 'kai', dx - 30, GY, S, t, { seat: GY - 98, lean: 16, handR: [dx + 80 + k * 5, GY - 162], handL: [dx + 62 - k * 5, GY - 160], elbow: -1, expr: t > YEAR ? 'happy' : 'determined', look: 0.4 })); }
      else M.celebrate('kai2', dx - 60, GY, S, t, 15.2); }
    U.tagN('KAI GETS UP', GREEN); U.counterN(t < YEAR ? 'HOURS BUILT' : 'BUILT IN A YEAR', t < YEAR ? (prog(t, UP, 8.5) * 2).toFixed(1) + ' H' : sales * 9, GREEN);
  } });
