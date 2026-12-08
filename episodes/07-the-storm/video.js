// Episode 07, "The Storm": a wordless short film. Kai is laid off and a small rain cloud follows him everywhere.
// He rewrites his resume 51 times until it works, turns it into a $15 template for people in the same storm, and the cloud clears.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const A = require('../../engine/actions'); const WL = require('../../engine/wordless');
const { GREEN, GOLD, RED, lerp, prog, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const { W, H, FLOOR, sm, c, room, glow, vignette, cam, dayTag, caption, desk, chair, laptopAt, screen, poofAt } = WL;
const L = require('../../shorts/lib');
const npc = (col, hair = 'short', top = 'tee') => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: top, color: col }, pants: '#3b4252', shoes: '#e5e5e5' });
const FRIEND = npc('#e8590c', 'curly', 'hoodie'); const PEOPLE = [npc('#1c7ed6', 'bun'), npc('#2f9e44', 'short'), npc('#9c36b5', 'long')];

// ---- the cloud that follows him ------------------------------------------------------------------------
// s = size (1 = big storm cloud), rain 0..1, lt for animation; returns nothing. Lightning when `bolt` is near 1.
function cloud(x, y, s, lt, rain = 1, bolt = 0) { if (s <= 0.02) return;
  if (rain > 0) { c().save(); c().beginPath(); c().rect(x - 150 * s, y, 300 * s, FLOOR - y); c().clip(); c().strokeStyle = `rgba(160,190,255,${0.55 * rain})`; c().lineWidth = 3; c().beginPath();
    for (let i = 0; i < 60 * s; i++) { const rx = x - 150 * s + rnd(i) * 300 * s; const ry = y + ((rnd(i + 5) * 900 + lt * 1100) % 900); c().moveTo(rx, ry); c().lineTo(rx - 6, ry + 30); } c().stroke(); c().restore();
    for (let i = 0; i < 5; i++) { const k = ((lt * 2 + i / 5) % 1); alpha((1 - k) * rain * 0.6, () => { c().strokeStyle = 'rgba(160,190,255,0.7)'; c().lineWidth = 2; c().beginPath(); c().ellipse(x - 120 * s + rnd(i) * 240 * s, FLOOR - 2, 10 + k * 26, 3 + k * 5, 0, 0, Math.PI * 2); c().stroke(); }); } }
  if (bolt > 0.5) { c().save(); c().shadowColor = '#fff3bf'; c().shadowBlur = 30; line([[x, y + 20], [x - 30 * s, y + 120 * s], [x + 10 * s, y + 140 * s], [x - 20 * s, y + 260 * s]], '#fff3bf', 8 * s); c().restore(); }
  const col = rain > 0.2 ? '#3a4050' : '#6c7486'; for (const [dx, dy, r] of [[-90, 10, 60], [-30, -30, 80], [50, -10, 70], [110, 15, 50], [0, 20, 70]]) circle(x + dx * s, y + dy * s, r * s, col); for (const [dx, dy, r] of [[-40, -40, 50], [40, -24, 40]]) circle(x + dx * s, y + dy * s, r * s, rain > 0.2 ? '#4a5164' : '#8a92a6'); }
const sunny = (lt) => { K.bg('#5b86c4', '#d7e7f5', 960, 900, 1500); glow(1600, 200, 400, 'rgba(255,240,180,0.6)'); circle(1600, 200, 90, '#ffe08a'); for (let i = -1; i < 10; i++) { const bx = i * 230; const bh = 260 + rnd(i + 30) * 300; card(bx, FLOOR - bh, 190, bh, '#8aa2c2', 4); } card(0, FLOOR, W, H - FLOOR, '#5a6478', 0); card(0, FLOOR, W, 14, '#7a8498', 0); };
function office() { K.bg('#22252f', '#0a0b10', 960, 400, 1300); card(0, FLOOR, W, H - FLOOR, '#14161d', 0); card(380, 420, 1140, 480, '#353a47', 12, '#2b2f3a', 6); }
const box = (x, y) => { card(x - 70, y - 70, 140, 80, '#c9a77a', 6, '#8a5a3c', 3); card(x - 40, y - 100, 20, 40, '#40c057', 4); card(x + 10, y - 96, 30, 30, '#e9ecef', 4); };
const resumeScreen = (v, good) => { screen('#ffffff'); card(0, 0, 640, 60, good ? '#2f9e44' : '#495057', 0); T(good ? 'RESUME TEMPLATE' : 'RESUME v' + v, 320, 31, 26, '#ffffff', { spacing: 2 }); for (let i = 0; i < 7; i++) card(40, 90 + i * 40, 560 - (i % 3) * 120, 14, good ? (i % 3 ? '#b2f2bb' : '#2f9e44') : '#ced4da', 6); };
const sitType = (spec, x, lt, o = {}) => { const k = Math.sin(lt * 18) * (o.still ? 0 : 1); M.sit(spec, x, FLOOR, 1.05, lt, { seat: 745, lean: o.lean ?? 10, tilt: o.tilt, handL: [x + 180, 668 + k * 4], handR: [x + 220, 668 - k * 4], elbow: -1, expr: o.expr ?? 'tired', look: 0.4 }); };
const deskSet = (screenFn, sky = '#060a18') => { room({ wx: 1500, sky }); desk(1020); chair(760); laptopAt(1080, 680, 0.42, screenFn); };

// ---- scenes ----------------------------------------------------------------------------------------
const S = []; const add = (d, draw, sfx = [], o = {}) => S.push({ d, draw, sfx, ...o });
add(5, (lt) => { K.bg('#0b0c10', '#000000'); caption('Then the storm came.', 540, lt, 0.6, 4.6, '#ffffff', 60, { weight: 700 }); }, [['thunder', 1.0, 0.3], ['rain', 2.0, 0.25, 3]], { quietCut: true });
// laid off: the boss hands him a box, a cloud gathers over his head
add(9, (lt) => { const give = sm(prog(lt, 1.2, 2.2)); const form = sm(prog(lt, 3.0, 5.5)); cam(lt, 9, 1.0, 1.1, 1000, 560, () => { office();
  A.work('graves', 1300, FLOOR, 1.1, lt, { flip: true, handR: give < 0.95 ? [lerp(1200, 1060, give), 640] : undefined, expr: 'neutral' }); const r = A.work('kai', 880, FLOOR, 1.05, lt, { handR: give > 0.7 ? [990, 650] : undefined, handL: give > 0.7 ? [960, 660] : undefined, expr: lt > 2.5 ? 'shock' : 'neutral' });
  box(give > 0.7 ? 990 : lerp(1200, 1060, give), 690); cloud(880, 230, form * 0.75, lt, prog(lt, 5.0, 6.5), lt > 7.2 && lt < 7.4 ? 1 : 0); vignette(); }); dayTag('DAY 1', lt, '#ff6b6b'); },
  [['paper', 1.4, 1], ['thunder', 7.2, 0.5], ['rain', 5.2, 0.3, 3.8]]);
// he walks home carrying the box; the cloud follows, everyone else is in the sun
add(9, (lt) => { const x = lerp(300, 1300, prog(lt, 0, 9)); cam(lt, 9, 1.0, 1.06, 960, 600, () => { sunny(lt); PEOPLE.forEach((p, i) => { const px = 1900 - (lt - i * 2) * 300; if (px > -200 && px < 2100) M.walk(p, px, FLOOR, 1.0, { flip: true, expr: 'happy' }); });
  const p = M.walk('kai', x, FLOOR, 1.05, { handR: [x + 50, FLOOR - 230], handL: [x + 30, FLOOR - 220], expr: 'sad', lean: 8 }); box(x + 50, FLOOR - 196); cloud(x, 240, 0.8, lt, 1, lt > 5 && lt < 5.2 ? 1 : 0); }); dayTag('DAY 2', lt, '#ff6b6b'); },
  [['rain', 0, 0.35, 9], ['thunder', 5.0, 0.4]]);
// applications: rejection after rejection, the cloud rains on him indoors too
add(9, (lt) => { const n = Math.floor(lerp(1, 37, prog(lt, 0, 8))); cam(lt, 9, 1.0, 1.1, 1000, 540, () => { deskSet(() => { screen('#f8f9fa'); for (let i = 0; i < 5; i++) { card(30, 30 + i * 72, 580, 60, '#ffffff', 8, '#dee2e6', 2); T('Unfortunately...', 200, 60 + i * 72, 22, '#495057', { weight: 700 }); card(470, 46 + i * 72, 110, 28, '#ffe3e3', 6); T('REJECTED', 525, 60 + i * 72, 14, RED); } });
  sitType('kai', 770, lt, { expr: 'sad' }); cloud(860, 220, 0.7, lt, 1); vignette(); }); dayTag('APPLICATION ' + n, lt, '#ff6b6b'); }, [['rain', 0, 0.3, 9], ['error', 1.5, 0.3], ['error', 4.5, 0.3], ['error', 7.5, 0.3]]);
// he rewrites his resume again and again; crumpled versions pile up; thunder
add(9, (lt) => { const v = Math.floor(lerp(2, 50, prog(lt, 0, 8.5))); cam(lt, 9, 1.0, 1.12, 900, 600, () => { deskSet(() => resumeScreen(v, false));
  for (let i = 0; i < Math.min(18, Math.floor(lt * 2.2)); i++) circle(560 + rnd(i) * 200 - (i % 3) * 30, FLOOR - 16 - (i % 4) * 14, 18, '#f1f3f5'); sitType('kai', 770, lt, { expr: 'determined' }); cloud(860, 220, 0.62, lt, 0.8, lt > 4 && lt < 4.15 ? 1 : 0); vignette(); });
  if (lt > 4 && lt < 4.15) { c().fillStyle = 'rgba(230,236,255,0.6)'; c().fillRect(0, 0, W, H); } dayTag('VERSION ' + v, lt, GOLD); }, [['typing', 0, 0.4, 3.8], ['paper', 1, 1], ['thunder', 4, 0.5], ['typing', 4.6, 0.4, 4]]);
// version 51 gets an interview; the rain eases
add(8, (lt) => { const ring = 2.0; cam(lt, 8, 1.0, 1.08, 960, 540, () => { deskSet(() => resumeScreen(51, false)); const buzz = lt > ring && lt < ring + 1 ? Math.sin(lt * 90) * 4 : 0; card(1240 + buzz, 672, 110, 18, '#111114', 6); if (lt > ring) glow(1295, 670, 90, 'rgba(105,219,124,0.35)');
  const sit = () => sitType('kai', 770, lt, { expr: lt > ring ? 'shock' : 'tired', still: lt > ring }); const cheer = () => M.celebrate('kai', 860, FLOOR, 1.1, lt, ring + 1.0, { height: 80 }); if (lt < ring + 0.7) sit(); else M.transition(lt, ring + 0.7, 0.35, sit, cheer);
  cloud(860, 220, lerp(0.62, 0.45, sm(prog(lt, ring, ring + 2))), lt, lerp(0.8, 0.2, sm(prog(lt, ring, ring + 2)))); vignette(); });
  K.phone(1500, 470, 0.55, prog(lt, ring + 0.3, ring + 0.9), () => { c().fillStyle = '#ffffff'; c().fillRect(0, 0, 400, 720); card(0, 0, 400, 120, '#2f9e44', 0); T('INTERVIEW', 200, 64, 40, '#ffffff', { spacing: 3 }); T('We loved your resume.', 200, 220, 26, '#343a40', { weight: 700 }); T('Can you come in Monday?', 200, 270, 24, '#868e96', { weight: 700 }); }); dayTag('VERSION 51', lt, GREEN); },
  [['buzz', 2.0, 0.33], ['notif', 2.3, 0.33], ['chime', 3.0, 0.25]]);
// a friend in the same storm; Kai helps him with his resume; the friend's face lights up; so does Kai's idea
add(10, (lt) => { const sit = sm(prog(lt, 1.6, 2.6)); cam(lt, 10, 1.0, 1.08, 1000, 560, () => { deskSet(() => resumeScreen(0, lt > 4.5), '#0d1838');
  if (lt < 2.6) M.walk(FRIEND, lerp(1800, 1300, sm(prog(lt, 0, 2.4))), FLOOR, 1.05, { flip: true, expr: 'sad' }); else A.work(FRIEND, 1300, FLOOR, 1.05, lt, { flip: true, expr: lt > 5 ? 'happy' : 'sad', handR: lt > 6.5 && lt < 7.6 ? [1220, 560] : undefined });
  cloud(1300, 230, lerp(0.5, 0.0, sm(prog(lt, 5, 6.5))), lt, lerp(1, 0, sm(prog(lt, 5, 6.5)))); sitType('kai', 770, lt, { expr: lt > 5 ? 'happy' : 'determined' }); cloud(860, 220, 0.4, lt, 0.15);
  if (lt > 7.6) { const k = pop(lt, 7.6); at(880, 300, k, () => { glow(0, 0, 90, 'rgba(255,230,120,0.7)'); circle(0, 0, 30, '#ffe066'); card(-12, 26, 24, 18, '#adb5bd', 4); }); } vignette(); }); dayTag('A FRIEND', lt, GOLD); },
  [['typing', 3, 0.4, 2], ['chime', 7.6, 0.25]]);
// ACT II: the template
add(8, (lt) => { cam(lt, 8, 1.08, 1.0, 1000, 560, () => { deskSet(() => { resumeScreen(0, true); card(380, 300, 220, 70, '#f1f3f5', 10); T('$15', 490, 335, 36, '#2f9e44'); }); sitType('kai', 770, lt, { expr: 'determined' });
  cloud(860, 220, 0.4, lt, 0.12); const u = sm(prog(lt, 1.0, 1.8)); line([[690, 700], [690, lerp(700, 420, u)]], '#495057', 6); if (u > 0.2) { c().fillStyle = '#e03131'; c().beginPath(); c().arc(690, lerp(700, 420, u), 160 * u, Math.PI, 0); c().fill(); } vignette(); }); dayTag('NIGHT 1', lt, GREEN); }, [['typing', 0.5, 0.5, 7]], { music: 'drive' });
add(8, (lt) => { const pub = 2.0; const zero = lt > 2.8; cam(lt, 8, 1.06, 1.14, 1060, 540, () => { deskSet(() => { if (lt < pub + 0.3) { resumeScreen(0, true); const pr = sm(prog(lt, pub - 0.4, pub)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.3))); card(200, 300 + pr * 4, 240, 70, '#1c7ed6', 18); T('PUBLISH  $15', 320, 336 + pr * 4, 28, '#ffffff', { spacing: 2 }); } else { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T('0', 320, 240, 150, RED); } });
  const tap = sm(prog(lt, pub - 0.6, pub - 0.1)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.5))); M.sit('kai', 770, FLOOR, 1.05, lt, { seat: 745, lean: zero ? lerp(10, -6, sm(prog(lt, 2.8, 3.6))) : 12, handL: [950, 668], handR: [lerp(990, 1080, tap), lerp(668, 640, tap)], elbow: -1, expr: zero ? (lt > 5.5 ? 'determined' : 'sad') : 'hopeful', look: 0.4 });
  cloud(860, 220, zero ? 0.5 : 0.38, lt, zero ? 0.6 : 0.1); vignette(); }); dayTag('NIGHT 14', lt, GREEN); }, [['send', 2.0, 0.2], ['rain', 2.8, 0.2, 5]]);
// first sale: a sunbeam breaks through the cloud
add(8, (lt) => { const sale = 2.0; const beam = sm(prog(lt, sale + 0.3, sale + 1.3)); cam(lt, 8, 1.0, 1.08, 960, 540, () => { deskSet(() => { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T(lt > sale ? '1' : '0', 320, 240, 150, lt > sale ? '#2f9e44' : RED); }, '#0d1838');
  if (beam > 0) { c().fillStyle = `rgba(255,236,170,${0.28 * beam})`; c().beginPath(); c().moveTo(820, 260); c().lineTo(920, 260); c().lineTo(1060, FLOOR); c().lineTo(700, FLOOR); c().closePath(); c().fill(); }
  const sit = () => sitType('kai', 770, lt, { expr: lt > sale ? 'shock' : 'determined', still: lt > sale }); const cheer = () => M.celebrate('kai', 860, FLOOR, 1.1, lt, sale + 1.0, { height: 100 }); if (lt < sale + 0.7) sit(); else M.transition(lt, sale + 0.7, 0.35, sit, cheer);
  cloud(860, 220, 0.42, lt, lerp(0.5, 0, beam)); if (lt > sale + 0.3) at(960, 140, pop(lt, sale + 0.3), () => { card(-330, -70, 660, 140, '#ffffff', 30); circle(-250, 0, 40, '#2f9e44'); T('$', -250, 4, 44, '#ffffff'); T('New sale!', -40, -22, 38, '#16161a', { align: 'left' }); T('Resume Template  +$15', -40, 24, 28, '#2f9e44', { align: 'left', weight: 800 }); }); vignette(); }); dayTag('NIGHT 25', lt, GREEN); },
  [['notif', 2.0, 0.33], ['cash', 2.6, 0.6], ['riser', 2.2, 0.5]]);
// sales and thank-you messages come in; the cloud shrinks to a puff
add(13, (lt) => { const k = prog(lt, 0, 12.5); const sales = Math.round(lerp(1, 2099, k ** 1.6)); const msgs = ['I got the job!', 'Hired after 2 weeks!', '3 interviews already', 'Thank you!!', 'Finally got a call back'];
  cam(lt, 13, 1.0, 1.06, 960, 540, () => { deskSet(() => { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T(sales.toLocaleString('en-US'), 320, 240, 120, '#2f9e44'); }, lt > 6 ? '#3b5a8a' : '#13204a'); sitType(lt > 9 ? 'kai2' : 'kai', 770, lt, { expr: 'happy' }); cloud(860, 220, lerp(0.42, 0.12, k), lt, 0); vignette(0.45); });
  msgs.forEach((m, i) => { const a = 1 + i * 2.2; const f = prog(lt, a, a + 0.4) * (1 - prog(lt, a + 1.8, a + 2.2)); if (f > 0) alpha(f, () => at(1460, 240 + (i % 3) * 150, 1, () => { card(-240, -50, 480, 100, '#ffffff', 26); circle(-190, 0, 30, ['#1c7ed6', '#e8590c', '#9c36b5', '#2f9e44', '#f59f00'][i]); T(m, 20, 0, 28, '#212529', { weight: 800 }); })); });
  dayTag('SALES ' + sales.toLocaleString('en-US'), lt, GREEN); }, [['counter', 0, 0.2, 12.5], ['notif', 1, 0.2], ['notif', 3.2, 0.2], ['notif', 5.4, 0.2], ['notif', 7.6, 0.2], ['notif', 9.8, 0.2]]);
// outside in the sun, the last little cloud: he blows it away
add(8, (lt) => { const blow = 3.0; cam(lt, 8, 1.06, 1.0, 960, 560, () => { sunny(lt); const puff = sm(prog(lt, blow, blow + 0.8)); if (lt < blow + 1) cloud(900 + puff * 600, 300 - puff * 200, 0.14 * (1 - puff), lt, 0); poofAt(1500, 100, lt, blow + 0.8, 8, 60);
  if (lt < blow + 1.2) A.work('kai2', 860, FLOOR, 1.05, lt, { lean: lt > blow - 0.4 ? -8 : 0, expr: 'smile', look: 0.6 }); else M.celebrate('kai2', 860, FLOOR, 1.05, lt, blow + 1.2, { height: 90 }); PEOPLE.forEach((p, i) => { const px = 1900 - (lt - i * 2) * 300; if (px > -200 && px < 2100) M.walk(p, px, FLOOR, 1.0, { flip: true, expr: 'happy' }); }); }); },
  [['poof', 3.8, 0.5], ['chime', 4.2, 0.25]], { fadeOut: 0.6 });
// ACT III
add(9, (lt) => WL.sunriseScene(lt, 9, 'DAY 270', 31485, 'from one $15 template'), [['counter', 4.2, 0.2, 2.2], ['chime', 6.4, 0.2]], { music: 'warm', fadeIn: 0.6 });
add(8, (lt) => cam(lt, 8, 1.04, 1.12, 1200, 620, () => { room({ wx: 1500, sky: '#6d9eea', moon: false, inner: '#3a3f52', outer: '#141620', floor: '#1a1c26' }); glow(1650, 320, 400, 'rgba(255,220,150,0.3)');
  M.idle('kai2', 1100, FLOOR, 1.1, lt, { handR: [1180, 560], elbow: -1, expr: 'happy', look: 0.5, prop: 'phone' });
  K.phone(1500, 520, 0.5, prog(lt, 0.8, 1.4), () => { c().fillStyle = '#ffffff'; c().fillRect(0, 0, 400, 720); ['I got the job!', 'Thank you Kai', 'Hired!', 'Worth every cent'].forEach((m, i) => { const f = prog(lt, 1.6 + i * 0.9, 2.0 + i * 0.9); if (f > 0) alpha(f, () => { card(30, 60 + i * 150, 340, 110, '#e7f5ff', 20); T(m, 200, 115 + i * 150, 26, '#1864ab', { weight: 800 }); }); }); }); vignette(0.35); }),
  [['notif', 1.6, 0.15], ['notif', 2.5, 0.15], ['notif', 3.4, 0.15]]);
add(6, (lt) => WL.strikeScene(lt, 'THE STORM', 'PASSED.'), [['slam', 1.4, 0.45], ['boom', 2.5, 0.45]]);
add(10, (lt) => cam(lt, 10, 1.0, 1.05, 960, 540, () => WL.guideScene(lt, 'What did your hardest year teach you?')), [['chime', 0.6, 0.2], ['chime', 3.6, 0.2]], { fadeOut: 1.2 });

const F = WL.film(S); const at0 = (m) => S.find((s) => s.music === m).start;
module.exports = { ...F, music: [['music-sad', 0.3], ['music-drive', at0('drive')], ['music-warm', at0('warm')]], clip: [at0('warm') - 21, 20] };
