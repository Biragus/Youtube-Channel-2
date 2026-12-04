// SAME SKILL. TWO WAYS TO GET PAID. Top: he trades hours, money ticks only while he works; at night he sleeps and it stops.
// Bottom: Kai spends the first nights packaging what he knows into a guide; after that, money ticks day and night, even while he sleeps.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, lerp, prog, at } = K;
const L = require('./lib');
const CUT = 21; const S = 0.7; const DAY = 3.2; // one day/night cycle
const BEATS = [[0, 'WEEK 1'], [DAY * 1.5, 'MONTH 2'], [DAY * 3, 'MONTH 6'], [DAY * 4.5, 'YEAR 1']]; const READY = DAY * 1.6;
const isNight = (t) => ((t / DAY) % 1) > 0.6;
const nightK = (t) => { const u = (t / DAY) % 1; return M.smooth(prog(u, 0.55, 0.65)) * (1 - M.smooth(prog(u, 0.95, 1))); };
// top: paid only in daytime; bottom: paid once the guide is live, day and night, faster over time
const topPay = (t) => { let v = 0; for (let x = 0; x < t; x += 0.05) if (!isNight(x)) v += 0.05 * 60; return v; };
const kaiPay = (t) => { let v = 0; for (let x = READY; x < t; x += 0.05) v += 0.05 * 9 * (2 + (x - READY) * 2.2); return v; };
module.exports = U.make({ cut: CUT, head: ['SAME SKILL.', 'TWO WAYS TO GET PAID.', GOLD], beats: BEATS, lessonAt: 17.6, lesson: ['STOP SELLING HOURS.', 'SELL WHAT YOU KNOW.', GREEN],
  draw: (y0, t, fy) => {
    const n = nightK(t); U.room(y0, t, { night: n > 0.5 ? 1 : 0, wx: y0 ? 760 : 120, lampX: y0 ? 140 : 900 }); D.mono(y0 ? '#24304a' : '#2a2a40', 0.3 + n * 0.25);
    U.desk(560, fy, 300); U.chair(500, fy);
    const work = (spec, expr) => () => { const k = Math.sin(t * 22); M.sit(spec, 500, fy, S, t, { seat: fy - 100, lean: 16, handR: [632 + k * 6, fy - 168], handL: [612 - k * 6, fy - 166], elbow: -1, expr, look: 0.4 }); };
    const sleep = (spec) => () => M.sit(spec, 500, fy, S, t, { seat: fy - 100, lean: 58, tilt: 30, handR: [600, fy - 160], handL: [590, fy - 156], elbow: -1, expr: 'sleep' });
    const blend = (a, b) => { const u = (t / DAY) % 1; if (u < 0.6) return (u > 0.0 && t > DAY && u < 0.08) ? M.transition(u, 0, 0.08, b, a) : a(); return M.transition(u, 0.6, 0.06, a, b); };
    if (!y0) { const pay = topPay(t); U.laptop(600, fy - 150, (w) => { K.T(n > 0.5 ? 'OFF THE CLOCK' : 'ON THE CLOCK', w / 2, 30, 14, n > 0.5 ? '#868e96' : '#ffd43b', { spacing: 2 }); K.T('$60/HR', w / 2, 64, 26, n > 0.5 ? '#495057' : '#ffd43b'); }, 1, 'rgba(255,210,120,0.2)');
      blend(work(U.him, t > 11 ? 'tired' : 'neutral'), sleep(U.him)); if (n > 0.5) K.alpha(n, () => { for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); K.alpha(Math.sin(k * Math.PI), () => K.T('z', 560 + k * 40, fy - 300 - k * 80, 22 + k * 10, '#adb5bd')); } });
      U.tag(y0, 'SELLS HOURS', GOLD); U.counter(y0, n > 0.5 ? 'PAUSED' : 'EARNED', pay, GOLD); return; }
    const pay = kaiPay(t); const live = t > READY; const pct = Math.min(100, Math.round(prog(t, 0.2, READY) * 100));
    U.laptop(600, fy - 150, (w) => { if (!live) { K.T('MY GUIDE', w / 2, 24, 14, '#e9ecef', { spacing: 2 }); K.card(14, 44, 122, 12, '#23324a', 6); K.card(14, 44, 122 * pct / 100, 12, GREEN, 6); } else { K.T('SALES ON', w / 2, 30, 14, '#adb5bd', { spacing: 2 }); K.T('24/7', w / 2, 64, 30, GREEN, { glow: GREEN, blur: 10 }); } });
    const spec = t > DAY * 4.6 ? 'kai2' : 'kai'; blend(work(spec, live ? 'happy' : 'determined'), sleep(spec));
    if (live) { const every = Math.max(0.15, 0.9 - (t - READY) * 0.06); const ph = ((t - READY) % every) / every; L.coin(lerp(680, 760, ph), fy - 230 - Math.sin(ph * Math.PI) * 50, 10, ph * 8); }
    U.tag(y0, 'SELLS WHAT HE KNOWS', GREEN); U.counter(y0, live ? (n > 0.5 ? 'EARNING WHILE ASLEEP' : 'EARNED') : 'BUILDING', pay, GREEN);
  } });
