// Episode 05, "The Loop": a wordless short film. Alarm, bus, office, couch, repeat, hundreds of times. One night Kai turns
// the skill he uses at work every day (spreadsheets) into a $19 template. Sales slowly come in; he quits and the loop breaks.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const A = require('../../engine/actions'); const WL = require('../../engine/wordless');
const { GREEN, GOLD, RED, lerp, prog, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const { W, H, FLOOR, sm, c, room, glow, vignette, cam, dayTag, caption, bed, nightstand, desk, chair, laptopAt, screen, poofAt } = WL;
const npc = (col, hair = 'short', top = 'shirt') => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: top, color: col, shirt: '#e9ecef' }, pants: '#3b4252', shoes: '#e5e5e5' });
const P1 = npc('#5c6f8a', 'curly'); const P2 = npc('#8a5c6f', 'bun', 'tee'); const P3 = npc('#6f8a5c', 'short', 'tee');

// ---- props ----------------------------------------------------------------------------------------
function wallClock(x, y, r, h) { circle(x, y, r + 8, '#2b2f3a'); circle(x, y, r, '#e9ecef'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line([[x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8], [x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92]], '#495057', 4); }
  const ha = (h % 12) / 12 * Math.PI * 2; const ma = (h % 1) * Math.PI * 2; line([[x, y], [x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5]], '#212529', 8); line([[x, y], [x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78]], '#212529', 5); circle(x, y, 7, RED); }
// a spreadsheet on a 640x400 screen; fill 0..1 colours the cells in
function sheetScreen(fill = 0, title) { screen('#f8f9fa'); card(0, 0, 640, 44, title ? '#2f9e44' : '#1c7ed6', 0); if (title) T(title, 320, 23, 22, '#ffffff', { spacing: 2 });
  for (let r = 0; r < 8; r++) for (let q = 0; q < 6; q++) { const x = 20 + q * 100; const y = 60 + r * 40; c().strokeStyle = '#ced4da'; c().lineWidth = 2; c().strokeRect(x, y, 100, 40); const k = r * 6 + q; if (fill * 48 > k) card(x + 6, y + 10, 70 - (k % 3) * 16, 18, title ? (q === 0 ? '#2f9e44' : '#b2f2bb') : '#a5d8ff', 3); } }
function paperStack(x, y, n) { for (let i = 0; i < n; i++) card(x + Math.sin(i * 2.1) * 6, y - i * 7, 130, 7, i % 2 ? '#f1f3f5' : '#dee2e6', 2); }
function mug(x, y, steam = true) { card(x - 16, y - 34, 32, 34, '#e9ecef', 6); c().strokeStyle = '#e9ecef'; c().lineWidth = 5; c().beginPath(); c().arc(x + 18, y - 18, 9, -1.2, 1.2); c().stroke(); if (steam) for (let i = 0; i < 2; i++) { const k = ((K.now?.() ?? 0) + i * 0.5) % 1; } }
// seated at a desk, typing (no furniture)
const sitType = (spec, x, lt, o = {}) => { const k = Math.sin(lt * 18) * (o.still ? 0 : 1); M.sit(spec, x, FLOOR, 1.05, lt, { seat: 745, lean: o.lean ?? 10, tilt: o.tilt, handL: [x + 180, 668 + k * 4], handR: [x + 220, 668 - k * 4], elbow: -1, expr: o.expr ?? 'tired', look: 0.4 }); };

// ---- the four stops of the loop (each a full scene; the montage reuses them) ------------------------------
function bedS(lt, o = {}) { room({ wx: 1500 }); const k = sm(prog(lt, 1.0, 1.8)); bed(lt, { hand: lt > 1.0 && lt < 3.2 ? [lerp(1130, 1450, k), lerp(660, 640, k) - Math.sin(k * Math.PI) * 60] : null, expr: o.expr ?? 'tired' });
  nightstand(1460, o.time ?? (lt < 1.8 ? '6:00' : '6:09'), lt, { ring: lt < 1.8 }); vignette(); }
function busS(lt, o = {}) { K.bg('#1a1e2a', '#07080c', 960, 300, 1400); card(0, FLOOR, W, H - FLOOR, '#121520', 0);
  c().save(); c().beginPath(); for (let i = 0; i < 5; i++) c().roundRect(80 + i * 370, 180, 320, 260, 16); c().clip(); c().fillStyle = o.day ? '#6d8fb8' : '#0b1222'; c().fillRect(0, 180, W, 260);
  for (let j = 0; j < 14; j++) { const x = ((j * 260 - lt * 700) % 2200 + 2200) % 2200 - 150; card(x, 300 + (j % 3) * 30, 120 + (j % 4) * 40, 160, o.day ? '#4a6a8a' : '#151b2b', 4); if (!o.day) for (let q = 0; q < 3; q++) card(x + 20 + q * 34, 320 + (j % 3) * 30, 14, 18, 'rgba(255,212,59,0.5)', 2); }
  for (let j = 0; j < 6; j++) { const x = ((j * 400 - lt * 1400) % 2400 + 2400) % 2400 - 200; glow(x, 250, 50, 'rgba(255,220,150,0.25)'); } c().restore();
  for (let i = 0; i < 5; i++) { c().strokeStyle = '#2b3142'; c().lineWidth = 10; c().strokeRect(80 + i * 370, 180, 320, 260); }
  line([[0, 120], [W, 120]], '#868e96', 10); for (const px of [420, 1240]) line([[px, 120], [px, FLOOR]], '#868e96', 10);
  card(1320, 700, 520, 40, '#3a3f4b', 10); card(1320, 560, 520, 150, '#30343f', 16);
  const sway = Math.sin(lt * 1.4) * 10; M.sit(P1, 1420, FLOOR, 1.0, lt, { seat: 742, armR: [24, -128], prop: 'phone', expr: 'tired', look: 0.2 }); M.sit(P2, 1680, FLOOR, 1.0, lt + 2, { seat: 742, armR: [24, -128], prop: 'phone', expr: 'neutral', look: -0.2 });
  const hx = 640 + sway; line([[hx, 120], [hx, 240]], '#adb5bd', 4); card(hx - 14, 236, 28, 30, '#adb5bd', 10);
  M.idle(o.spec ?? 'kai', 600 + sway * 0.6, FLOOR, 1.05, lt, { handR: [hx, 270], armL: o.phone ? undefined : [10, 6], handL: o.phone ? [540 + sway, 560] : undefined, elbow: -1, prop: o.phone ? 'phone' : undefined, expr: o.expr ?? 'tired', look: o.phone ? 0.2 : 0.5 });
  vignette(); }
function officeS(lt, o = {}) { K.bg('#22252f', '#0a0b10', 960, 400, 1300); card(0, FLOOR, W, H - FLOOR, '#14161d', 0); for (let i = 0; i < 8; i++) card(i * 250, 120, 6, 780, 'rgba(255,255,255,0.03)', 0);
  card(380, 420, 1140, 480, '#353a47', 12, '#2b2f3a', 6); for (let i = 0; i < 5; i++) line([[400 + i * 230, 440], [400 + i * 230, 880]], 'rgba(0,0,0,0.12)', 3);
  wallClock(1700, 230, 80, o.hour ?? lerp(9, 17, prog(lt, 0.5, (o.d ?? 8) - 0.5)));
  desk(1060); card(1060, 610, 18, 80, '#2b2f3a', 4); card(980, 600, 180, 10, '#2b2f3a', 4); at(1069, 515, 1, () => { card(-160, -110, 320, 210, '#111318', 10); c().save(); c().beginPath(); c().rect(-148, -98, 296, 186); c().clip(); c().translate(-148, -98); c().scale(296 / 640, 186 / 400); (o.screen ?? (() => sheetScreen(0.3 + 0.1 * Math.sin(lt))))(); c().restore(); });
  paperStack(1230, 684, o.stack ?? 6); chair(820);
  if (o.kai !== false) sitType(o.spec ?? 'kai', 830, lt, { expr: o.expr ?? 'tired', lean: 12, still: o.still });
  vignette(); }
function couchS(lt, o = {}) { room({ wx: 220, sky: '#0b1430' }); const fl = 0.5 + 0.5 * Math.sin(lt * 7) * Math.sin(lt * 2.3); card(1360, 420, 400, 240, '#111318', 10); card(1376, 436, 368, 208, `rgb(${60 + fl * 60},${90 + fl * 50},${150 + fl * 60})`, 4); card(1520, 660, 80, 120, '#1a1d24', 4); glow(1560, 540, 420, `rgba(120,160,255,${0.1 + fl * 0.1})`);
  card(540, 600, 560, 120, '#352d3e', 30); card(520, 700, 600, 110, '#3d3346', 30); card(500, 640, 90, 170, '#3d3346', 30); card(1050, 640, 90, 170, '#3d3346', 30);
  const nod = Math.max(0, Math.sin(lt * 0.9 - 1)) ** 2; M.sit(o.spec ?? 'kai', 820, FLOOR, 1.05, lt, { seat: 732, lean: 6, tilt: 12 + nod * 28, handL: [880, 700], handR: [920, 700], elbow: -1, expr: nod > 0.4 ? 'sleep' : 'tired', look: 0.6 }); card(850, 690, 120, 14, '#adb5bd', 4); card(860, 676, 100, 16, '#c2410c', 6);
  vignette(0.6); }

// ---- scenes ----------------------------------------------------------------------------------------
const S = []; const add = (d, draw, sfx = [], o = {}) => S.push({ d, draw, sfx, ...o });

// ACT I: the loop
add(5, (lt) => { K.bg('#0b0c10', '#000000'); caption('Every day was the same.', 540, lt, 0.6, 4.6, '#ffffff', 60, { weight: 700 }); }, [['heartbeat', 0.4, 0.6], ['heartbeat', 2.4, 0.5]], { quietCut: true });
add(7, (lt) => { cam(lt, 7, 1.0, 1.1, 1250, 650, () => bedS(lt)); dayTag('LOOP 1', lt); }, [['alarm', 0.2, 1, 1.4], ['slam', 1.8, 0.35]]);
add(7, (lt) => { cam(lt, 7, 1.04, 1.12, 700, 560, () => busS(lt)); dayTag('LOOP 1', lt); }, [['rumble', 0, 0.4], ['rumble', 3, 0.4]]);
add(8, (lt) => { const boss = sm(prog(lt, 3.2, 4.6)); cam(lt, 8, 1.0, 1.08, 1000, 560, () => { officeS(lt, { stack: 6 + Math.floor(sm(prog(lt, 4.6, 5.2)) * 8) });
    if (lt > 3) { const bx = lerp(1880, 1500, boss); if (lt < 4.6) M.walk('graves', bx, FLOOR, 1.1, { flip: true, handR: [bx - 60, 600], expr: 'angry' }); else { A.work('graves', 1500, FLOOR, 1.1, lt, { flip: true, handR: lt < 5.2 ? [1380, 660] : undefined, expr: 'smug' }); } if (lt < 5.0) paperStack(bx - 120, 600 - (lt > 4.6 ? -60 * sm(prog(lt, 4.6, 5.0)) : 0), 8); } }); dayTag('LOOP 1', lt); },
  [['typing', 0.2, 0.25, 3.0], ['clock', 0, 1, 3], ['paper', 4.8, 1]]);
add(7, (lt) => { cam(lt, 7, 1.04, 1.12, 900, 620, () => couchS(lt)); dayTag('LOOP 1', lt); }, [['clock', 0.5, 1, 6]]);
// the loop speeds up: the four stops flash by, the counter climbs
add(11, (lt) => { const step = Math.min(0.75, 0.75 - lt * 0.05); const i = Math.floor(lt / Math.max(0.22, step)) % 4; const sub = (lt % Math.max(0.22, step)) + 2;
  cam(lt, 11, 1.0, 1.14, 960, 560, () => [bedS, busS, (x) => officeS(x, { stack: 14 }), couchS][i](sub)); const n = Math.floor(lerp(2, 847, prog(lt, 0, 10.4) ** 2.4)); dayTag('LOOP ' + n, lt); },
  Array.from({ length: 14 }, (_, k) => ['whoosh', 0.75 * k, 0.4]).concat([['heartbeat', 6, 0.6], ['heartbeat', 8, 0.7], ['heartbeat', 9.5, 0.8]]));
// the wall calendar fills with red X's; he sits on the edge of the bed, head down
add(8, (lt) => cam(lt, 8, 1.0, 1.16, 900, 460, () => { room({ window: false, inner: '#1b1f2b' });
  card(560, 120, 760, 520, '#e9ecef', 10, '#adb5bd', 6); card(560, 120, 760, 70, RED, 10); for (let r = 0; r < 5; r++) for (let q = 0; q < 7; q++) { const x = 590 + q * 102; const y = 210 + r * 82; c().strokeStyle = '#ced4da'; c().lineWidth = 2; c().strokeRect(x, y, 96, 76);
    const k = prog(lt, 0.3 + (r * 7 + q) * 0.12, 0.5 + (r * 7 + q) * 0.12); if (k > 0) { line([[x + 16, y + 14], [x + 16 + 64 * Math.min(1, k * 2), y + 14 + 50 * Math.min(1, k * 2)]], '#e03131', 7); if (k > 0.5) line([[x + 80, y + 14], [x + 80 - 64 * (k - 0.5) * 2, y + 14 + 50 * (k - 0.5) * 2]], '#e03131', 7); } }
  card(300, 760, 560, 60, '#3a2a22', 10); card(280, 700, 120, 120, '#2a1e18', 10); const slump = sm(prog(lt, 4.6, 6)); M.sit('kai', 600, FLOOR, 1.05, lt, { seat: 760, lean: 10 + slump * 30, tilt: 10 + slump * 26, handL: slump > 0.5 ? [690, 620] : [650, 740], handR: slump > 0.5 ? [720, 610] : [700, 740], elbow: -1, expr: 'sad', look: slump > 0.3 ? 0 : 0.6 }); vignette(0.65); }),
  [['pen', 0.3, 0.5, 4.4], ['heartbeat', 5, 0.6]], { fadeOut: 0.5 });

// ACT II: one night, something different
add(8, (lt) => { cam(lt, 8, 1.1, 1.0, 1000, 560, () => { room({ wx: 1500, sky: '#060a18' }); wallClock(300, 260, 70, 23 + prog(lt, 0, 8) * 0.3); const open = sm(prog(lt, 1.0, 1.8)); desk(1020); chair(760);
    c().save(); c().translate(1080, 680); c().scale(0.42, 0.42); c().translate(-1080, -680); if (open > 0.05) K.laptop(1080, 680, 1, () => { c().globalAlpha = open; sheetScreen(prog(lt, 2.5, 7.5), 'BUDGET TEMPLATE'); }); else card(1080 - 400, 680 - 20, 800, 40, '#3a3f4d', 10); c().restore();
    glow(1080, 560, 220 * open, 'rgba(57,255,20,0.18)'); sitType('kai', 770, lt, { expr: lt > 2.5 ? 'determined' : 'neutral', still: lt < 2.5 }); vignette(); }); dayTag('NIGHT 1', lt, GREEN); }, [['typing', 2.5, 0.5, 5]], { music: 'drive' });
add(8, (lt) => { cam(lt, 8, 1.04, 1.12, 700, 560, () => busS(lt, { phone: true, day: true, expr: 'smile' }));
  K.phone(1460, 480, 0.55, prog(lt, 1.2, 1.9), () => { c().fillStyle = '#fff9db'; c().fillRect(0, 0, 400, 720); T('IDEAS', 200, 70, 40, '#212529', { spacing: 3 }); ['budget sheet', 'bill tracker', 'savings goal', 'debt payoff'].forEach((s2, i) => { const k = prog(lt, 2 + i * 1.1, 2.6 + i * 1.1); if (k > 0) { alpha(k, () => { card(40, 150 + i * 100, 36, 36, '#2f9e44', 6); line([[46, 168 + i * 100], [56, 178 + i * 100], [72, 158 + i * 100]], '#fff', 5); T(s2, 100, 168 + i * 100, 30, '#343a40', { align: 'left', weight: 700 }); }); } }); });
  dayTag('DAY 6', lt, GREEN); }, [['rumble', 0, 0.35], ['pen', 2, 0.4, 4]]);
add(8, (lt) => { cam(lt, 8, 1.0, 1.1, 1000, 560, () => { room({ wx: 1500, sky: '#060a18' }); wallClock(300, 260, 70, 2 + prog(lt, 0, 8) * 0.4); desk(1020); chair(760); laptopAt(1080, 680, 0.42, () => sheetScreen(0.7 + 0.3 * prog(lt, 0, 8), 'BUDGET TEMPLATE')); glow(1080, 560, 220, 'rgba(57,255,20,0.14)');
    for (let i = 0; i < Math.min(5, 1 + Math.floor(lt / 1.4)); i++) mug(830 + i * 48 + (i > 2 ? 280 : 0), 690, false);
    const doze = Math.max(0, Math.sin((lt - 2) * 1.1)) ** 4 * (lt > 2 && lt < 6 ? 1 : 0); sitType('kai', 770, lt, { expr: doze > 0.4 ? 'sleep' : 'tired', tilt: doze * 34, still: doze > 0.3 }); vignette(0.6); }); dayTag('NIGHT 23', lt, GREEN); },
  [['typing', 0, 0.4, 2.2], ['clock', 2.2, 1, 3], ['typing', 5.8, 0.4, 2]]);
add(8, (lt) => { const pub = 2.0; const zero = lt > 2.8; cam(lt, 8, 1.06, 1.16, 1060, 540, () => { room({ wx: 1500, sky: '#060a18' }); desk(1020); chair(760);
    laptopAt(1080, 680, 0.42, () => { if (lt < pub + 0.3) { sheetScreen(1, 'BUDGET TEMPLATE'); const pr = sm(prog(lt, pub - 0.4, pub)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.3))); card(200, 300 + pr * 4, 240, 70, '#1c7ed6', 18); T('PUBLISH  $19', 320, 336 + pr * 4, 28, '#ffffff', { spacing: 2 }); } else { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T('0', 320, 240, 150, RED); } });
    glow(1080, 560, 220, zero ? 'rgba(255,80,80,0.12)' : 'rgba(57,255,20,0.14)'); const tap = sm(prog(lt, pub - 0.6, pub - 0.1)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.5)));
    M.sit('kai', 770, FLOOR, 1.05, lt, { seat: 745, lean: zero ? lerp(10, -6, sm(prog(lt, 2.8, 3.6))) : 12, handL: [950, 668], handR: [lerp(990, 1080, tap), lerp(668, 640, tap)], elbow: -1, expr: zero ? (lt > 5.5 ? 'determined' : 'sad') : 'hopeful', look: 0.4 }); vignette(); }); dayTag('NIGHT 30', lt, GREEN); },
  [['send', 2.0, 0.2], ['heartbeat', 3.0, 0.5]]);
add(8, (lt) => { const sale = 2.2; const up = lt > sale + 0.6; cam(lt, 8, 1.0, 1.08, 1000, 540, () => { room({ wx: 1500, sky: '#0d1838' }); desk(1020); chair(760); laptopAt(1080, 680, 0.42, () => sheetScreen(1, 'BUDGET TEMPLATE'));
    const buzz = lt > sale && lt < sale + 1 ? Math.sin(lt * 90) * 4 : 0; card(1240 + buzz, 672, 110, 18, '#111114', 6); card(1246 + buzz, 674, 98, 6, lt > sale ? '#69db7c' : '#1b1e27', 3); if (lt > sale) glow(1295, 670, 90, 'rgba(105,219,124,0.35)');
    const sit = () => sitType('kai', 770, lt, { expr: lt > sale ? 'shock' : 'determined', still: lt > sale }); const cheer = () => M.celebrate('kai', 860, FLOOR, 1.1, lt, sale + 0.6, { height: 110 });
    if (lt < sale + 0.3) sit(); else M.transition(lt, sale + 0.3, 0.35, sit, cheer);
    if (up) at(960, 260, pop(lt, sale + 0.6), () => { card(-330, -80, 660, 160, '#ffffff', 30); circle(-250, 0, 44, '#2f9e44'); T('$', -250, 4, 50, '#ffffff'); T('New sale!', -40, -26, 40, '#16161a', { align: 'left' }); T('Budget Template  +$19', -40, 26, 30, '#2f9e44', { align: 'left', weight: 800 }); }); vignette(); }); dayTag('NIGHT 41', lt, GREEN); },
  [['buzz', 2.2, 0.33], ['notif', 2.4, 0.33], ['cash', 2.8], ['chime', 3.2, 0.2]]);
// day job by day, template by night: the sales counter keeps climbing, the paper stack keeps shrinking in his head
add(12, (lt) => { const night = Math.floor(lt / 1.5) % 2 === 1; const sales = Math.round(lerp(1, 412, prog(lt, 0, 11.5) ** 1.8));
  cam(lt, 12, 1.0, 1.06, 960, 540, () => { if (night) { room({ wx: 1500, sky: '#060a18' }); desk(1020); chair(760); laptopAt(1080, 680, 0.42, () => sheetScreen(1, 'BUDGET TEMPLATE')); glow(1080, 560, 220, 'rgba(57,255,20,0.16)'); sitType('kai', 770, lt, { expr: 'determined' }); vignette(); }
    else officeS(lt, { stack: 10, expr: 'smile', hour: 9 + (lt % 1.5) * 5, screen: () => sheetScreen(0.5) }); });
  dayTag('SALES ' + sales, lt, GREEN); }, Array.from({ length: 8 }, (_, k) => ['whoosh', 1.5 * k, 0.4]).concat([['counter', 0, 0.2, 11.5]]));
// he hands in his notice and walks out into the light
add(10, (lt) => { const give = sm(prog(lt, 1.2, 2.0)) * (1 - sm(prog(lt, 3.2, 3.8))); const walk = prog(lt, 4.2, 8.5); const doorOpen = sm(prog(lt, 7.2, 8.0));
  cam(lt, 10, 1.0, 1.08, 900, 560, () => { officeS(lt, { kai: false, stack: 14, hour: 17 });
    card(140, 300, 240, 600, '#5c3d24', 8, '#2b2f3a', 8); if (doorOpen > 0) { c().fillStyle = `rgba(255,240,200,${0.9 * doorOpen})`; c().fillRect(150, 310, 220 * doorOpen, 590); glow(260, 600, 500 * doorOpen, 'rgba(255,230,170,0.5)'); }
    A.work('graves', 1400, FLOOR, 1.1, lt, { flip: true, handR: give > 0.6 ? [1300, 620] : undefined, expr: lt > 2.4 ? 'shock' : 'angry' });
    if (walk <= 0) { const r = A.work('kai', 1000, FLOOR, 1.05, lt, { handR: [lerp(1080, 1270, give), 620], expr: 'determined' }); if (give > 0.05 && lt < 3.4) card(r.handR[0] - 10, r.handR[1] - 30, 70, 46, '#f8f9fa', 4); }
    else if (walk < 1) M.walk('kai', lerp(1000, 300, sm(walk)), FLOOR, 1.05, { flip: true, expr: 'happy' });
    if (lt > 2.4 && lt < 4) card(1280, 600, 70, 46, '#f8f9fa', 4); }); dayTag('LAST DAY', lt, GREEN); },
  [['paper', 1.6, 1], ['boom', 2.4, 0.3], ['riser', 6.8, 0.8]], { fadeOut: 0.8 });

// ACT III: out of the loop
add(9, (lt) => WL.sunriseScene(lt, 9, 'DAY 365', 38420, 'from one $19 template'), [['counter', 4.2, 0.2, 2.2], ['chime', 6.4, 0.2]], { music: 'warm', fadeIn: 0.6 });
add(8, (lt) => cam(lt, 8, 1.04, 1.12, 1300, 640, () => { room({ wx: 1500, sky: '#6d9eea', moon: false, inner: '#3a3f52', outer: '#141620', floor: '#1a1c26' }); glow(1650, 320, 400, 'rgba(255,220,150,0.25)');
  bed(lt, { empty: true }); nightstand(1460, '7:30', lt, { color: '#69db7c' }); const sip = sm(prog(lt, 2.2, 2.8)) * (1 - sm(prog(lt, 3.6, 4.2)));
  M.idle('kai2', 1150, FLOOR, 1.1, lt, { handR: [1210 - sip * 40, 700 - sip * 150], elbow: -1, expr: 'smile', look: 0.6 }); mug(1222 - sip * 40, 718 - sip * 150); vignette(0.35); }), [['chime', 1.0, 0.2]]);
add(6, (lt) => WL.strikeScene(lt, 'THE LOOP', 'BROKEN.'), [['slam', 1.4, 0.45], ['boom', 2.5, 0.45]]);
add(10, (lt) => cam(lt, 10, 1.0, 1.05, 960, 540, () => WL.guideScene(lt, 'What skill do you use every day?')), [['chime', 0.6, 0.2], ['chime', 3.6, 0.2]], { fadeOut: 1.2 });

const F = WL.film(S); const at0 = (m) => S.find((s) => s.music === m).start;
module.exports = { ...F, music: [['music-curious', 0.3], ['music-drive', at0('drive')], ['music-warm', at0('warm')]], clip: [at0('warm') - 11, 20] };
