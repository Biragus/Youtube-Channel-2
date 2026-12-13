// "What happens if your shadow quits?" — pixel brain-rot short. node shorts/build.js shorts/pixel/shadow.js
const B = require('./brainrot');
const { c, clamp, prog, sm, lerp, pop, fig, room, scr, draw, drawAt, shot, pt, block, face, hud, callout, bigText, bubble, prop, ptxt, paper, phone, money, coin, sign, counter, flash, ending, makeShort } = B;
const SH = '#0d0908';

// the shadow: a dark copy of a pose on the wall, dx/dy source px from where the guy stands (fg = its own pose)
function shade(fg, f, z, sx, dx, dy = -20, o = {}) { draw(fg, [f[0] - dx, f[1] - dy], z, sx, { col: SH, alpha: o.alpha ?? 0.78, flip: o.flip }); const h = fg.pts.head; const p = scr([h[0] + dx, h[1] + dy], f, z, sx);
  if (o.flip) p[0] = 540 + ((fg.canvas.width * B.GY.PX - h[0]) - f[0] + dx) * z + sx;
  if (o.eyes !== false) face([p[0] + (o.flip ? 8 : -8) * z, p[1] - 6 * z], 4.4 * z, { ink: SH, look: o.look ?? 0, open: o.open ?? 1, mouth: o.mouth ?? 'none', brow: o.brow, browCol: '#000' });
  if (o.shades) { block(p[0] - 46 * z, p[1] - 18 * z, 62 * z, 12 * z, '#343a40', 1); block(p[0] - 42 * z, p[1] - 15 * z, 10 * z, 4 * z, '#ced4da', 1); block(p[0] - 14 * z, p[1] - 15 * z, 10 * z, 4 * z, '#ced4da', 1); }
  return p; }
// guy and shadow in one shot
function duo(name, arg, o, f, z, sh = {}) { const g = fig(name, arg, o); const s = fig(sh.name ?? name, sh.arg ?? arg, sh.o ?? { expr: o.expr }); const sx = room(f, z, sh.shake ?? 0, sh.theme);
  let sp = null; if (!sh.hide) sp = shade(s, f, z, sx, sh.dx ?? 110, sh.dy ?? -20, sh); draw(g, f, z, sx); const r = { fg: g, sx, sp }; ['head', 'hand'].forEach((k) => { r[k] = scr(g.pts[k], f, z, sx); }); return r; }
const W = [480, 520];
const spot = () => { const g = c(); const r = g.createRadialGradient(540, 820, 40, 540, 820, 620); r.addColorStop(0, 'rgba(255,236,170,0.75)'); r.addColorStop(0.6, 'rgba(255,212,120,0.35)'); r.addColorStop(1, 'rgba(255,212,120,0)'); g.fillStyle = r; g.fillRect(0, 0, 1080, 1920); };

const STORY = [
  ['What happens if your shadow quits?', [
    (t, d) => { duo('stand', 0, {}, W, lerp(1.45, 1.6, t / d), { open: t < 0.5 ? 0 : 1 }); hud('WHAT HAPPENS IF', 'YOUR SHADOW QUITS?', '#ffa94d', t); },
    (t, d) => { const h = pt('stand', 0, {}, 'head'); duo('stand', 0, {}, [h[0] + 110, h[1] + 120], lerp(3.2, 3.8, t / d), { look: Math.floor(t * 3) % 2 ? 1 : -1 }); hud('WHAT HAPPENS IF', 'YOUR SHADOW QUITS?', '#ffa94d', 9); }]],
  ['Day one. Your shadow follows you everywhere. Like always.', [
    (t, d) => { duo('walk', t, {}, [lerp(620, 420, t / d), 520], 1.35, { arg: t, dx: 120, eyes: false }); hud('DAY 1: SHADOW', 'STATUS: EMPLOYED', '#69db7c', t); },
    (t, d) => { duo('flex', sm(prog(t, 0.1, 0.5)), { expr: 'smile' }, [500, 500], lerp(1.5, 1.6, t / d), { dx: 120, eyes: false }); hud('DAY 1: SHADOW', 'STATUS: EMPLOYED', '#69db7c', 9); }]],
  ["But lately, it's been staying a step behind.", [
    (t, d) => { duo('walk', t, {}, [lerp(560, 400, t / d), 520], 1.35, { arg: Math.max(0, t - 0.35), dx: lerp(120, 300, sm(t / d)), look: 1 }); hud('DAY 3: SHADOW', 'DELAY: ' + Math.round(lerp(0, 350, t / d)) + ' MS', '#ffd43b', t); }]],
  ['Day five. It hands in a two-week notice.', [
    (t) => { const s = duo('stand', 0, { expr: 'shock' }, [520, 470], 1.55, { name: 'reach', arg: sm(prog(t, 0.1, 0.4)), o: {}, dx: 190, brow: 0.5 }); paper(760, 820, 6, pop(t, 0.35), [['NOTICE', '#212529', 9], ['2 WEEKS', '#e03131', 8], ['- SHADOW', '#868e96', 6]], null, 0, 0.1); hud('DAY 5: SHADOW', 'STATUS: RESIGNING', '#ff6b6b', t); }]],
  ['Reason for leaving: "creative differences."', [
    (t) => { room(W, 1.5); paper(540, 920, 9.5, 1, [['REASON FOR', '#212529', 7], ['LEAVING:', '#212529', 7], ['', '#000', 7]], 'CREATIVE', prog(t, 0.35, 0.5)); bigText('DIFFERENCES', 540, 1440, 16, '#e03131', pop(t, 0.8), { px: 7 }); }]],
  ['Day ten. It makes a LinkedIn.', [
    (t) => { room(W, 1.5); phone(540, 900, 13, pop(t, 0.05), [['SHADOW', '#212529', 7], ['PRO', '#495057', 6], ['FOLLOWER', '#495057', 6]], 0, { pic: '#dee2e6', drawPic: (p) => { p.fillStyle = SH; p.fillRect(15, 13, 10, 10); p.fillRect(11, 24, 18, 11); p.fillStyle = '#fff'; p.fillRect(17, 16, 2, 2); p.fillRect(21, 16, 2, 2); } }); hud('DAY 10: SHADOW', 'NEW PROFILE CREATED', '#4dabf7', t); }]],
  ['"Open to work. Ten years of following experience."', [
    (t) => { room(W, 1.5); phone(540, 900, 13, 1, [['SHADOW', '#212529', 7], ['OPEN TO', '#2b8a3e', 6], ['WORK', '#2b8a3e', 6]], 0, { pic: '#dee2e6', drawPic: (p) => { p.strokeStyle = '#40c057'; p.lineWidth = 2; p.strokeRect(10, 10, 20, 24); p.fillStyle = SH; p.fillRect(15, 13, 10, 10); p.fillRect(11, 24, 18, 11); } });
      bubble(540, 360, '10 YRS FOLLOWING EXP.', pop(t, 0.6), { size: 38, tail: 0 }); }]],
  ['Day twelve. It posts a dance video. Forty million views.', [
    (t) => { const poses = [['flex', 1], ['shock', 1], ['reach', 1], ['flex', 0.5], ['shock', 0.6]]; const [n, a] = poses[Math.floor(t * 5) % poses.length]; const sx = room(W, 1.5, 0, 'night'); spot(); shade(fig(n, a), W, 1.5, sx, 0, 0, { flip: Math.floor(t * 2.5) % 2 === 1, mouth: 'grin', alpha: 0.95 });
      c().fillStyle = 'rgba(255,212,59,0.08)'; c().fillRect(0, 0, 1080, 1920); hud('DAY 12: DANCE VIDEO', 'POSTED', '#ffd43b', t); },
    (t, d) => { const sx = room(W, 1.5, 0, 'night'); spot(); shade(fig('flex', 1), [W[0] - 40, W[1] + 160], 1.6, sx, 0, 0, { mouth: 'grin', alpha: 0.95 }); counter(540, 340, 'VIEWS', Math.round(lerp(0, 40e6, sm(prog(t, 0, d - 0.2)))).toLocaleString('en-US'), '#ffd43b'); }]],
  ['Now it has a manager. And a Netflix deal.', [
    (t) => { const sx = room([480, 560], 1.6); shade(fig('stand', 0), [480, 560], 1.6, sx, 0, 0, { shades: true, mouth: 'smirk', alpha: 0.95, eyes: false }); bubble(760, 520, 'MY MANAGER WILL CALL YOU', pop(t, 0.2), { size: 28, tail: -1 }); },
    (t) => { room(W, 1.5); paper(540, 900, 9, 1, [['STREAMING', '#212529', 8], ['DEAL', '#212529', 10], ['SHADOW x 3 SEASONS', '#868e96', 5]], 'SIGNED', prog(t, 0.35, 0.5), -0.05); for (let i = 0; i < 6; i++) coin(160 + i * 150, ((t * 600 + i * 300) % 1700) - 100, 10); }]],
  ['Meanwhile, you stand in the sun… and nothing.', [
    (t, d) => { const s = shot('stand', 0, { expr: 'strain' }, [480, lerp(520, 470, t / d)], 1.5, 0, 'sun'); prop(24, 24, 10, 860, 300, 1, (p) => { p.fillStyle = '#fab005'; p.fillRect(4, 4, 16, 16); p.fillStyle = '#ffd43b'; p.fillRect(6, 6, 12, 12); p.fillStyle = '#fff3bf'; p.fillRect(8, 8, 4, 4); for (const [x, y] of [[10, 0], [10, 22], [0, 10], [22, 10]]) { p.fillStyle = '#fab005'; p.fillRect(x, y, 4, 2); p.fillRect(y, x, 2, 4); } });
      hud('DAY 20: SUNNY', 'SHADOW: NOT FOUND', '#e03131', t); },
    (t) => { const a = pt('stand', 0, {}, 'ankle'); shot('stand', 0, { expr: 'shock' }, [a[0] + 40, a[1] - 60], 3.6, 0, 'sun'); callout([540, 1260], [760, 1500], 'NOTHING', pop(t, 0.3)); }]],
  ["No shadow. People think you're a vampire.", [
    (t) => { shot('shock', sm(prog(t, 0, 0.3)), { expr: 'shock' }, [480, 500], 1.6, t > 0.3 ? 7 : 0, 'sun'); bubble(250, 420, 'VAMPIRE!!', pop(t, 0.3), { size: 50, tail: 1, bg: '#ffe3e3' }); bubble(800, 640, 'GARLIC!!', pop(t, 0.6), { size: 50, tail: -1, bg: '#ffe3e3' }); bubble(300, 1500, 'NO REFLECTION?', pop(t, 0.9), { size: 38, tail: 1, bg: '#ffe3e3' }); }]],
  ['Day thirty. Your shadow comes back.', [
    (t, d) => { const sx = room(W, 1.45); const k = t / d; shade(fig('walk', t), [W[0] - lerp(380, 120, k), W[1]], 1.45, sx, 0, 0, { shades: true, eyes: false, alpha: 0.95 }); draw(fig('stand', 0, { expr: 'shock' }), [W[0] + 120, W[1]], 1.45, sx); hud('DAY 30: SHADOW', 'IS BACK?', '#ffa94d', t); }]],
  ['Only to ask you for a selfie.', [
    (t) => { const sx = room([500, 470], 1.4); const sh = fig('reach', 1); shade(sh, [500 - 170, 470], 1.4, sx, 0, 0, { shades: true, eyes: false, alpha: 0.95 }); draw(fig('stand', 0, { expr: 'sad' }), [500 + 40, 470], 1.4, sx);
      const hp = scr(sh.pts.hand, [330, 470], 1.4, sx); phone(hp[0] - 30, hp[1] - 40, 4, 1, [['', '#000', 5]], -0.2, { screen: '#343a40' }); bubble(780, 380, 'SMILE, FAN!', pop(t, 0.15), { size: 40, tail: 1 }); if (t > 1.0 && t < 1.12) flash(0.8); }]],
  ...ending('shadow'),
];

module.exports = makeShort(STORY, { name: 'shadow', sfx: [['blip', 0, 0, 0.5], ['paper', 3, 0, 0.35], ['slam', 4, 0, 0.35, 0.6], ['notif', 5, 0, 0.05], ['riser', 7, 1, 0, 0.6], ['cash', 8, 1, 0.3, 0.7], ['chime', 9, 0, 0.1], ['scratch', 10, 0, 0.25], ['door', 11, 0, 0.1], ['blip', 12, 0, 1.0], ['cash', 14, 0, 0.4, 0.7], ['send', 15, 0, 1.9]] });
