// Episode 06, "The Chain": a wordless short film. Kai drags an iron ball of debt chained to his ankle everywhere he goes.
// Being broke taught him to eat well on $3 a day. He turns that into a $12 guide; every sale chips the ball, until the chain snaps.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const A = require('../../engine/actions'); const WL = require('../../engine/wordless');
const { GREEN, GOLD, RED, lerp, prog, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const { W, H, FLOOR, sm, c, room, glow, vignette, cam, dayTag, caption, bed, desk, chair, laptopAt, screen, poofAt } = WL;
const npc = (col, hair = 'short', top = 'tee') => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: top, color: col }, pants: '#3b4252', shoes: '#e5e5e5' });
const PEOPLE = [npc('#1c7ed6', 'curly'), npc('#e8590c', 'bun'), npc('#2f9e44', 'short', 'hoodie'), npc('#9c36b5', 'long')];
const DEBT = 4180;
const money = (v) => '$' + Math.max(0, Math.round(v)).toLocaleString('en-US');

// ---- props ----------------------------------------------------------------------------------------
function ironBall(x, gy, r, label, cracks = 0) { const g = c().createRadialGradient(x - r * 0.35, gy - r - r * 0.35, r * 0.1, x, gy - r, r); g.addColorStop(0, '#6c727e'); g.addColorStop(0.5, '#2b2f3a'); g.addColorStop(1, '#0d0f14');
  c().save(); c().translate(x, gy + 4); c().scale(1, 0.2); const sh = c().createRadialGradient(0, 0, 0, 0, 0, r * 1.3); sh.addColorStop(0, 'rgba(0,0,0,0.5)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); c().fillStyle = sh; c().fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); c().restore();
  c().fillStyle = g; c().beginPath(); c().arc(x, gy - r, r, 0, Math.PI * 2); c().fill(); circle(x + r * 0.62, gy - r * 1.55, r * 0.12, '#3a3f4b');
  for (let i = 0; i < cracks; i++) { const a = rnd(i * 7) * Math.PI * 2; const l = r * (0.4 + rnd(i) * 0.5); line([[x + Math.cos(a) * r * 0.2, gy - r + Math.sin(a) * r * 0.2], [x + Math.cos(a + 0.3) * l * 0.6, gy - r + Math.sin(a + 0.3) * l * 0.6], [x + Math.cos(a) * l, gy - r + Math.sin(a) * l]], '#ffd43b', 3); }
  if (label && r > 40) T(label, x, gy - r, Math.min(60, r * 0.42), '#ff6b6b', { glow: '#ff0000', blur: 14 }); }
function chain(a, b, broken = -1) { const dx = b[0] - a[0]; const dy = b[1] - a[1]; const L = Math.hypot(dx, dy); const n = Math.max(2, Math.floor(L / 20)); const sag = Math.min(40, L * 0.08);
  for (let i = 0; i < n; i++) { if (i === broken) continue; const u = (i + 0.5) / n; const x = a[0] + dx * u; const y = a[1] + dy * u + Math.sin(u * Math.PI) * sag; c().save(); c().translate(x, y); c().rotate(Math.atan2(dy, dx) + (i % 2 ? Math.PI / 2 : 0) * 0.0); c().strokeStyle = '#adb5bd'; c().lineWidth = 5; c().beginPath(); c().ellipse(0, 0, 13, i % 2 ? 4 : 8, 0, 0, Math.PI * 2); c().stroke(); c().restore(); } }
// a night street, scrolled by `off`
function street(lt, off = 0) { K.bg('#141a2a', '#05060a', 960, 300, 1500); for (let i = 0; i < 40; i++) circle(rnd(i) * W, rnd(i + 9) * 300 + 40, 1.6, 'rgba(255,255,255,0.4)');
  for (let i = -1; i < 14; i++) { const bw = 160 + rnd(i + 20) * 120; const bh = 260 + rnd(i + 30) * 320; const bx = ((i * 230 - off * 0.4) % 3220 + 3220) % 3220 - 300; card(bx, FLOOR - bh, bw, bh, '#1b2033', 4); for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) if (rnd(i * 31 + r * 3 + q) > 0.55) card(bx + 22 + q * 44, FLOOR - bh + 26 + r * 54, 18, 26, 'rgba(255,212,59,0.35)', 2); }
  card(0, FLOOR, W, H - FLOOR, '#14161d', 0); card(0, FLOOR, W, 14, '#2b2f3a', 0); for (let i = 0; i < 12; i++) { const x = ((i * 240 - off) % 2880 + 2880) % 2880 - 300; line([[x, FLOOR + 14], [x - 30, H]], 'rgba(255,255,255,0.05)', 3); }
  for (let i = 0; i < 4; i++) { const x = ((i * 640 + 300 - off) % 2560 + 2560) % 2560 - 300; line([[x, FLOOR], [x, FLOOR - 420]], '#3a3f4b', 10); line([[x, FLOOR - 420], [x + 50, FLOOR - 420]], '#3a3f4b', 8); glow(x + 50, FLOOR - 400, 200, 'rgba(255,214,140,0.25)'); circle(x + 50, FLOOR - 404, 12, '#fff4d6'); } }
// Kai walking right while dragging the ball behind; returns the ankle point
function dragWalk(spec, x, lt, r, o = {}) { const p = M.walk(spec, x, FLOOR, o.s ?? 1.05, { lean: o.lean ?? 14, stride: o.stride ?? 70, expr: o.expr ?? 'tired' }); const ank = [p.footL[0] - 6, p.footL[1] - 10]; const bx = x - 140 - r;
  ironBall(bx, FLOOR, r, o.label); chain(ank, [bx + r * 0.7, FLOOR - r * 0.4]); if (Math.sin(lt * 9) > 0.3) for (let i = 0; i < 3; i++) circle(bx - r * 0.2 - i * 16 - rnd(Math.floor(lt * 20) + i) * 20, FLOOR - 4 - rnd(i + Math.floor(lt * 20)) * 14, 3, '#ffd43b'); return ank; }
const plate = (x, y, col) => { card(x - 50, y - 8, 100, 14, '#f1f3f5', 7); c().fillStyle = col; c().beginPath(); c().ellipse(x, y - 12, 34, 14, 0, Math.PI, 0); c().fill(); circle(x - 12, y - 18, 7, '#ffd43b'); circle(x + 14, y - 16, 6, '#51cf66'); };
const guideCover = () => { screen('#fff4e6'); card(0, 0, 640, 90, '#e8590c', 0); T('EAT WELL', 320, 34, 34, '#ffffff', { spacing: 3 }); T('ON $3 A DAY', 320, 72, 22, '#ffe8cc', { spacing: 3 }); for (let i = 0; i < 3; i++) { circle(140 + i * 180, 220, 60, ['#ffa94d', '#69db7c', '#ffd43b'][i]); circle(140 + i * 180, 220, 40, '#fff4e6'); } T('30 RECIPES · SHOPPING LISTS', 320, 330, 22, '#7a3e0e', { spacing: 2 }); };
const kitchen = (lt) => { room({ wx: 1460, sky: '#0d1838' }); card(900, 640, 900, 260, '#3a2f2a', 8); card(890, 620, 920, 26, '#5c4a3e', 6); card(1150, 560, 180, 60, '#2b2f3a', 6); for (let i = 0; i < 2; i++) circle(1190 + i * 100, 560, 26, '#1a1d24'); };

// ---- scenes ----------------------------------------------------------------------------------------
const S = []; const add = (d, draw, sfx = [], o = {}) => S.push({ d, draw, sfx, ...o });
add(5, (lt) => { K.bg('#0b0c10', '#000000'); caption('Every step cost more.', 540, lt, 0.6, 4.6, '#ffffff', 60, { weight: 700 }); }, [['heartbeat', 0.4, 0.6], ['heartbeat', 2.4, 0.5]], { quietCut: true });
// dragging the ball down the street, people pass him
add(9, (lt) => { const x = lerp(700, 1050, prog(lt, 0, 9)); cam(lt, 9, 1.06, 1.0, 900, 620, () => { street(lt, lt * 60); dragWalk('kai', x, lt, 120, { label: money(DEBT) });
  PEOPLE.slice(0, 2).forEach((p, i) => { const px = -200 + (lt - i * 2.5) * 380; if (px > -200 && px < 2100) M.walk(p, px, FLOOR, 1.0, { expr: 'neutral' }); }); vignette(); }); dayTag('DEBT ' + money(DEBT), lt, '#ff6b6b'); }, [['rumble', 0, 0.3], ['rumble', 3, 0.3], ['rumble', 6, 0.3]]);
// the mailbox: bills pile on and the ball swells
add(8, (lt) => { const grow = sm(prog(lt, 2.2, 6.5)); const r = lerp(120, 165, grow); const debt = lerp(DEBT, 4840, grow); cam(lt, 8, 1.0, 1.1, 1000, 600, () => { street(lt, 900);
  card(1280, 600, 150, 120, '#1c4f8a', 14); card(1345, 720, 20, 180, '#2b2f3a', 4); const open = sm(prog(lt, 1.2, 1.8)); c().save(); c().translate(1280, 660); c().rotate(-open * 0.9); card(0, -10, 150, 20, '#1c4f8a', 6); c().restore();
  for (let i = 0; i < 6; i++) { const k = prog(lt, 1.8 + i * 0.5, 2.6 + i * 0.5); if (k <= 0) continue; const x = lerp(1330, 620, easeOut(k)); const y = lerp(640, FLOOR - r * 1.6, k) - Math.sin(k * Math.PI) * 160; alpha(1 - prog(k, 0.85, 1), () => at(x, y, 1, () => { card(-40, -26, 80, 52, '#f8f9fa', 4); card(-28, -10, 56, 18, '#ffe3e3', 3); T('DUE', 0, 0, 14, RED); }, k * 3)); }
  A.work('kai', 1120, FLOOR, 1.05, lt, { handR: [1290, 650], expr: lt > 2.5 ? 'worried' : 'tired' }); ironBall(860 - r, FLOOR, r, money(debt)); chain([1100, FLOOR - 10], [860 - r * 0.3, FLOOR - r * 0.4]); vignette(); }); dayTag('DEBT ' + money(debt), lt, '#ff6b6b'); }, [['paper', 1.8, 1], ['paper', 2.8, 1], ['rumble', 3, 0.4]]);
// he sits on the ball while people walk by free
add(8, (lt) => { cam(lt, 8, 1.0, 1.12, 960, 640, () => { street(lt, 1500); ironBall(960, FLOOR, 165, null); M.sit('kai', 960, FLOOR, 1.05, lt, { seat: FLOOR - 300, lean: 16, tilt: 22, handL: [1000, FLOOR - 250], handR: [1030, FLOOR - 255], elbow: -1, expr: 'sad', look: 0 }); chain([1000, FLOOR - 10], [1060, FLOOR - 60]);
  PEOPLE.forEach((p, i) => { const px = -200 + (lt - i * 1.6) * 420; if (px > -200 && px < 2100) M.walk(p, px, FLOOR, 1.0, { expr: 'happy' }); }); vignette(0.6); }); dayTag('DEBT ' + money(4840), lt, '#ff6b6b'); }, [['heartbeat', 2, 0.5], ['heartbeat', 5, 0.5]]);
// night: the interest keeps ticking while he lies awake
add(8, (lt) => { const debt = lerp(4840, 4980, prog(lt, 0.5, 7.5)); cam(lt, 8, 1.0, 1.1, 900, 620, () => { room({ wx: 1500 }); bed(lt, { expr: 'sad' }); ironBall(260, FLOOR, 140, money(debt)); chain([380, FLOOR - 40], [600, 700]); vignette(0.65); });
  dayTag('DEBT ' + money(debt), lt, '#ff6b6b'); }, [['clock', 0, 1, 8]], { fadeOut: 0.4 });
// he cooks a cheap, good meal; a neighbour smells it, knocks, tastes it: a light comes on
add(10, (lt) => { const knock = 3.4; const give = sm(prog(lt, 5.2, 6.0)); cam(lt, 10, 1.0, 1.08, 1000, 600, () => { kitchen(lt);
  for (let i = 0; i < 4; i++) { const k = ((lt * 0.5 + i / 4) % 1); alpha((1 - k) * 0.6, () => glow(1190 + Math.sin(k * 6 + i) * 20, 520 - k * 200, 40 + k * 30, 'rgba(230,235,245,0.5)')); } card(1150, 500, 90, 60, '#868e96', 10);
  card(200, 300, 220, 600, '#5c3d24', 8, '#2b2f3a', 8); const op = sm(prog(lt, knock + 0.4, knock + 1.0)); if (op > 0) { c().fillStyle = `rgba(255,230,180,${0.8 * op})`; c().fillRect(210, 310, 200 * op, 590); }
  if (lt > knock + 0.6) A.work(PEOPLE[1], 330, FLOOR, 1.0, lt, { handR: give > 0.5 ? [470, 680] : undefined, expr: lt > 6.5 ? 'happy' : 'neutral' });
  const stir = Math.sin(lt * 6) * 14; const r = lt < 4.6 ? A.work('kai', 1060, FLOOR, 1.05, lt, { handR: [1180 + stir, 520], expr: 'determined' }) : A.work('kai', lerp(1060, 620, sm(prog(lt, 4.6, 5.4))), FLOOR, 1.05, lt, { flip: true, handR: [lerp(1000, 500, give), 680], expr: 'smile' });
  if (lt > 4.6) plate(r.handR[0], r.handR[1] + 6, '#e8590c'); ironBall(1400, FLOOR, 90, null); chain([1050, FLOOR - 10], [1360, FLOOR - 40]);
  if (lt > 7.2) { const k = pop(lt, 7.2); at(r.hip[0] + 10, r.hip[1] - 300, k, () => { glow(0, 0, 90, 'rgba(255,230,120,0.7)'); circle(0, 0, 30, '#ffe066'); card(-12, 26, 24, 18, '#adb5bd', 4); }); } vignette(); }); dayTag('DINNER: $2.80', lt, GOLD); },
  [['punch', knockT(3.4), 0.3], ['punch', 3.65, 0.3], ['chime', 7.2, 0.25]]);
function knockT(x) { return x; }
// ACT II: writing it down, night after night
add(8, (lt) => { cam(lt, 8, 1.08, 1.0, 1000, 560, () => { room({ wx: 1500, sky: '#060a18' }); WL.typingAt('kai', 700, lt, () => { guideCover(); alpha(1 - prog(lt, 0, 6), () => { screen('#ffffff'); for (let i = 0; i < 6; i++) card(40, 40 + i * 50, 560 * Math.min(1, Math.max(0, (lt - i) / 1.5)), 16, '#ced4da', 6); }); });
  ironBall(420, FLOOR, 90, null); chain([730, FLOOR - 10], [460, FLOOR - 40]); vignette(); }); dayTag('NIGHT 1', lt, GREEN); }, [['typing', 0.3, 0.5, 7]], { music: 'drive' });
add(8, (lt) => { const flash = [1.6, 3.4, 5.2].reduce((m, f) => Math.max(m, 1 - Math.abs(lt - f) * 6), 0); cam(lt, 8, 1.0, 1.1, 1000, 600, () => { kitchen(lt); ['#e8590c', '#2f9e44', '#f59f00'].forEach((col, i) => plate(1050 + i * 220, 618, col));
  A.work('kai', 880, FLOOR, 1.05, lt, { handR: [1000, 420], handL: [990, 440], expr: 'determined', look: 0.5 }); card(990, 400, 40, 70, '#111114', 6); ironBall(500, FLOOR, 90, null); chain([880, FLOOR - 10], [540, FLOOR - 40]); vignette(); });
  alpha(flash, () => { c().fillStyle = '#ffffff'; c().fillRect(0, 0, W, H); }); dayTag('NIGHT 9', lt, GREEN); }, [['send', 1.6, 0.15], ['send', 3.4, 0.15], ['send', 5.2, 0.15]]);
add(8, (lt) => { const pub = 2.0; const zero = lt > 2.8; cam(lt, 8, 1.06, 1.14, 1060, 540, () => { room({ wx: 1500, sky: '#060a18' }); desk(1020); chair(760);
  laptopAt(1080, 680, 0.42, () => { if (lt < pub + 0.3) { guideCover(); const pr = sm(prog(lt, pub - 0.4, pub)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.3))); card(200, 300 + pr * 4, 240, 70, '#1c7ed6', 18); T('PUBLISH  $12', 320, 336 + pr * 4, 28, '#ffffff', { spacing: 2 }); } else { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T('0', 320, 240, 150, RED); } });
  const tap = sm(prog(lt, pub - 0.6, pub - 0.1)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.5))); M.sit('kai', 770, FLOOR, 1.05, lt, { seat: 745, lean: zero ? lerp(10, -6, sm(prog(lt, 2.8, 3.6))) : 12, handL: [950, 668], handR: [lerp(990, 1080, tap), lerp(668, 640, tap)], elbow: -1, expr: zero ? (lt > 5.5 ? 'determined' : 'sad') : 'hopeful', look: 0.4 });
  ironBall(480, FLOOR, 90, null); chain([780, FLOOR - 10], [520, FLOOR - 40]); vignette(); }); dayTag('NIGHT 20', lt, GREEN); }, [['send', 2.0, 0.2], ['heartbeat', 3.0, 0.5]]);
// the first sale: a crack runs through the ball
add(8, (lt) => { const sale = 2.0; cam(lt, 8, 1.0, 1.1, 900, 600, () => { room({ wx: 1500, sky: '#0d1838' }); desk(1020); chair(760); laptopAt(1080, 680, 0.42, () => { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T(lt > sale ? '1' : '0', 320, 240, 150, lt > sale ? '#2f9e44' : RED); });
  const sit = () => M.sit('kai', 770, FLOOR, 1.05, lt, { seat: 745, lean: 6, handL: [950, 668], handR: [990, 668], elbow: -1, expr: lt > sale ? 'shock' : 'determined', look: 0.4 }); const stand = () => A.work('kai', 700, FLOOR, 1.05, lt, { flip: true, expr: 'happy', look: -0.4 });
  if (lt < sale + 1.2) sit(); else M.transition(lt, sale + 1.2, 0.4, sit, stand);
  if (lt > sale) { const k = prog(lt, sale + 0.2, sale + 0.9); L1(lt, sale, k); } ironBall(460, FLOOR, 90, null, lt > sale + 0.5 ? 3 : 0); chain([780, FLOOR - 10], [500, FLOOR - 40]); vignette(); }); dayTag('DEBT ' + money(lt > sale + 0.6 ? 4968 : 4980), lt, '#ff6b6b'); },
  [['notif', 2.0, 0.33], ['glass', 2.6, 0.5], ['cash', 2.7, 0.6]]);
function L1(lt, sale, k) { if (k > 0 && k < 1) L.coin(lerp(1080, 460, k), 600 - Math.sin(k * Math.PI) * 200, 18, k * 10); }
const L = require('../../shorts/lib');
// every sale chips the ball smaller; the debt falls
add(13, (lt) => { const k = prog(lt, 0, 12.5); const r = lerp(90, 26, k ** 0.9); const debt = lerp(4968, 140, k ** 0.9); const sales = Math.round(lerp(1, 418, k ** 1.4));
  cam(lt, 13, 1.0, 1.06, 960, 560, () => { room({ wx: 1500, sky: lt > 6.5 ? '#13204a' : '#060a18' }); desk(1020); chair(760); laptopAt(1080, 680, 0.42, () => { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T(String(sales), 320, 240, 130, '#2f9e44'); });
    WL.typingAt('kai', 760, lt, () => {}, { expr: 'determined', typing: true, glow: 'rgba(57,255,20,0.14)' }); laptopAt(1080, 680, 0.42, () => { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T(String(sales), 320, 240, 130, '#2f9e44'); });
    const ph = (lt * 1.1) % 1; L.coin(lerp(1080, 460, ph), 600 - Math.sin(ph * Math.PI) * 200, 16, ph * 10); ironBall(460, FLOOR, r, null, Math.floor(k * 12)); chain([780, FLOOR - 10], [460 + r * 0.6, FLOOR - r * 0.4]); vignette(); });
  dayTag('DEBT ' + money(debt), lt, debt < 1000 ? GREEN : '#ff6b6b'); }, [['counter', 0, 0.2, 12.5]]);
// the last link snaps; the ball rolls away and bursts
add(8, (lt) => { const snap = 2.4; cam(lt, 8, 1.1, 1.0, 900, 620, () => { street(lt, 2200); const pull = sm(prog(lt, 0.8, snap)); const broke = lt > snap;
  const roll = broke ? (lt - snap) * 320 : 0; if (lt < snap + 1.6) ironBall(700 - roll, FLOOR, 26, null, 8); poofAt(700 - 512, FLOOR - 26, lt, snap + 1.6, 10, 70);
  if (!broke) chain([900 + pull * 20, FLOOR - 10], [726, FLOOR - 10]); else { chain([900, FLOOR - 10], [860, FLOOR - 20]); if (lt < snap + 0.4) glow(820, FLOOR - 20, 120, 'rgba(255,230,150,0.8)'); }
  const k = sm(prog(lt, snap + 0.3, snap + 0.9)); if (!broke) A.work('kai', 930, FLOOR, 1.05, lt, { lean: -10 - pull * 14, expr: 'determined' }); else M.transition(lt, snap, 0.4, () => A.work('kai', 930, FLOOR, 1.05, lt, { lean: -24, expr: 'shock' }), () => M.celebrate('kai2', 960, FLOOR, 1.1, lt, snap + 0.6, { height: 120 })); vignette(0.5); }); dayTag('DEBT $0', lt, GREEN); },
  [['glass', 2.4, 0.8], ['boom', 2.4, 0.4], ['poof', 4.0, 0.6]]);
// he runs down the street, free
add(8, (lt) => { cam(lt, 8, 1.0, 1.06, 960, 600, () => { street(lt, 2400 + lt * 500); M.march('kai2', 900, FLOOR, 1.05, lt * 600, { run: true, profile: true, expr: 'happy' }); PEOPLE.slice(2).forEach((p, i) => { const px = 1800 - lt * 260 - i * 600; if (px > -200) M.walk(p, px, FLOOR, 1.0, { flip: true, expr: 'happy' }); }); vignette(0.45); }); },
  [['riser', 6.4, 0.8]], { fadeOut: 0.6 });
// ACT III
add(9, (lt) => WL.sunriseScene(lt, 9, 'DAY 300', 22560, 'from one $12 guide'), [['counter', 4.2, 0.2, 2.2], ['chime', 6.4, 0.2]], { music: 'warm', fadeIn: 0.6 });
add(8, (lt) => cam(lt, 8, 1.04, 1.12, 1100, 620, () => { kitchen(lt); glow(1500, 300, 500, 'rgba(255,220,150,0.25)'); ['#e8590c', '#2f9e44'].forEach((col, i) => plate(1300 + i * 220, 618, col));
  const stir = Math.sin(lt * 5) * 12; A.work('kai2', 1060, FLOOR, 1.05, lt, { handR: [1180 + stir, 520], expr: 'happy' }); for (let i = 0; i < 4; i++) { const k = ((lt * 0.5 + i / 4) % 1); alpha((1 - k) * 0.5, () => glow(1190, 520 - k * 200, 40 + k * 30, 'rgba(230,235,245,0.5)')); } vignette(0.35); }), [['chime', 1.0, 0.2]]);
add(6, (lt) => WL.strikeScene(lt, 'THE CHAIN', 'GONE.'), [['slam', 1.4, 0.45], ['boom', 2.5, 0.45]]);
add(10, (lt) => cam(lt, 10, 1.0, 1.05, 960, 540, () => WL.guideScene(lt, 'What did being broke teach you?')), [['chime', 0.6, 0.2], ['chime', 3.6, 0.2]], { fadeOut: 1.2 });

const F = WL.film(S); const at0 = (m) => S.find((s) => s.music === m).start;
module.exports = { ...F, music: [['music-sad', 0.3], ['music-drive', at0('drive')], ['music-warm', at0('warm')]], clip: [at0('warm') - 21, 20] };
