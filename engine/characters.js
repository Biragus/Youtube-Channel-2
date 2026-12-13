// Character system for the transformation-story channel.
// One rig, many characters: a solid black round head with white eyes, a coloured outfit, thin black limbs.
// drawCharacter(ctx, spec, opts) draws a front-facing figure standing with its feet at (opts.x, opts.y).

const BLACK = '#111114';
// Skin and eye colour of the character being drawn; set from the spec (c.skin, c.eye) on each draw call.
let SKIN = BLACK;
let EYE = '#ffffff';
let GLOW = false; let IRIS = null; let EYESTYLE = null;
function usePalette(c) { SKIN = c.skin ?? BLACK; EYE = c.eye ?? '#ffffff'; GLOW = !!c.eyeGlow; IRIS = c.iris ?? null; EYESTYLE = c.eyeStyle ?? null; }
const rad = (d) => (d * Math.PI) / 180;
// DETAIL.on: shaded, textured drawing (hoodie seams, pocket, cords, cuffs, soles, head light). Off by default so older videos stay identical.
// DETAIL.mouth: 0..1 how open the mouth is while talking (null = the expression's own mouth). DETAIL.blink: 0..1 eyelids closing.
const DETAIL = { on: false, mouth: null, blink: 0 };

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
}

// ---- expressions and poses ---------------------------------------------
const EXPRESSIONS = {
  neutral: { eyes: 'open', mouth: 'flat' },
  happy: { eyes: 'happy', mouth: 'grin' },
  smile: { eyes: 'open', mouth: 'smile' },
  sad: { eyes: 'sad', mouth: 'frown' },
  cry: { eyes: 'sad', mouth: 'frown', tear: true },
  tired: { eyes: 'tired', mouth: 'flat', bags: true },
  shock: { eyes: 'shock', mouth: 'open' },
  angry: { eyes: 'angry', mouth: 'frown' },
  determined: { eyes: 'angry', mouth: 'flat' },
  smug: { eyes: 'smug', mouth: 'smirk' },
  laugh: { eyes: 'happy', mouth: 'grin' },
  worried: { eyes: 'sad', mouth: 'open', sweat: true },
  sleep: { eyes: 'closed', mouth: 'flat' },
};

// Arm and leg angles are degrees from "hanging straight down", positive = outward from the body.
// Each limb is [upper, bend]; the lower segment points at upper + bend.
const POSES = {
  stand: { lean: 0, tilt: 0, armL: [8, 4], armR: [8, 4], legL: [5, 0], legR: [5, 0] },
  slump: { lean: 0, tilt: 9, drop: 10, armL: [3, 2], armR: [3, 2], legL: [4, 0], legR: [4, 0] },
  power: { lean: 0, tilt: -3, armL: [40, -110], armR: [40, -110], legL: [11, 0], legR: [11, 0] },
  crossed: { lean: 0, tilt: 3, armL: [22, -104], armR: [18, -98], legL: [6, 0], legR: [6, 0] },
  wave: { lean: 0, tilt: -4, armL: [8, 4], armR: [148, 24], legL: [5, 0], legR: [5, 0] },
  point: { lean: 0, tilt: -5, armL: [8, 4], armR: [84, 4], legL: [7, 0], legR: [7, 0] },
  phone: { lean: 0, tilt: 8, armL: [8, 4], armR: [22, -132], legL: [5, 0], legR: [5, 0] },
  cheer: { lean: 0, tilt: -6, armL: [150, 16], armR: [150, 16], legL: [10, 0], legR: [10, 0] },
  shrug: { lean: 0, tilt: 6, armL: [50, 62], armR: [50, 62], legL: [6, 0], legR: [6, 0] },
  hipHand: { lean: 0, tilt: 5, armL: [8, 4], armR: [40, -110], legL: [8, 0], legR: [4, 0] },
};

// ---- head --------------------------------------------------------------
const HEAD_R = 62;

function eye(ctx, x, y, side, kind) {
  const big = kind === 'shock';
  if (kind === 'closed') { ctx.save(); ctx.strokeStyle = IRIS || EYESTYLE ? '#1d1714' : EYE; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - 2, 13, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke(); ctx.restore(); return; } // asleep
  if ((IRIS || EYESTYLE) && kind === 'happy') { ctx.save(); ctx.strokeStyle = '#1d1714'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y + 8, 14, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); ctx.restore(); return; } // closed, smiling eyes
  if (GLOW) { ctx.save(); ctx.shadowColor = EYE; ctx.shadowBlur = 26; ctx.fillStyle = EYE; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.ellipse(x, y + 4, 9, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  if (EYESTYLE && typeof EYESTYLE === 'object') return customEye(ctx, x, y, side, kind, big);
  if (EYESTYLE) return styledEye(ctx, x, y, side, kind, big);
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y, big ? 19 : 14, big ? 23 : 19, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = EYE; ctx.fillRect(x - 32, y - 32, 64, 64);
  if (IRIS) { const r = big ? 9 : 10.5; const iy = kind === 'happy' ? y - 4 : y + 3; ctx.fillStyle = IRIS; ctx.beginPath(); ctx.arc(x + side * 1.5, iy, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#140c08'; ctx.beginPath(); ctx.arc(x + side * 1.5, iy, r * 0.48, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x + side * 1.5 + 3, iy - 4, 2.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = SKIN; ctx.beginPath();
  if (kind === 'happy') ctx.ellipse(x, y + 17, 24, 19, 0, 0, Math.PI * 2);
  else if (kind === 'tired') ctx.rect(x - 32, y - 32, 64, 30);
  else if (kind === 'smug') ctx.rect(x - 32, y - 32, 64, 25);
  else if (kind === 'shock' && !IRIS) ctx.arc(x, y, 5, 0, Math.PI * 2); // the black-head rig's pupil; faces with irises have their own
  else if (kind === 'sad' || kind === 'angry') {
    // a slanted eyelid: low on the outside for sad, low on the inside for angry
    const out = kind === 'sad' ? side : -side;
    ctx.moveTo(x - 32, y - 32); ctx.lineTo(x + 32, y - 32);
    ctx.lineTo(x + 32, y + (out > 0 ? 3 : -15)); ctx.lineTo(x - 32, y + (out > 0 ? -15 : 3)); ctx.closePath();
  }
  ctx.fill();
  if (DETAIL.blink > 0) { ctx.fillStyle = SKIN; const h = (big ? 46 : 38) * DETAIL.blink; ctx.fillRect(x - 32, y - 24, 64, h); ctx.fillRect(x - 32, y + 24 - h * 0.35, 64, h); }
  ctx.restore();
  if (DETAIL.marker) { ctx.save(); ctx.strokeStyle = '#141416'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, big ? 19 : 14, big ? 23 : 19, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } // marker look: outline the eye
}

// Fully described eyes (c.eyeStyle as an object): shape 'ellipse' | 'lens' | 'rect' | 'line' | 'shades',
// shock: overrides used only for the shock face; gap: a straight line floating this far above the eye.
// rx, ry, rot, sclera, iris + ir, pupil + pr, hl (highlights [[dx, dy, r]]), outline, lash (upper lid line width), lid (0..1 of the eye always covered from the top).
function customEye(ctx, x, y, side, kind, big) {
  const e = kind === 'shock' && EYESTYLE.shock ? { ...EYESTYLE, ...EYESTYLE.shock } : EYESTYLE; const ink = '#1d1714'; const k = big ? 1.18 : 1; const rx = (e.rx ?? 14) * k; const ry = (e.ry ?? 18) * k; const cy = y + 2;
  if (e.shape === 'line') { const h = kind === 'tired' || kind === 'smug' ? ry * 0.5 : ry; ctx.save(); ctx.strokeStyle = e.pupil ?? ink; ctx.lineWidth = e.w ?? 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, cy - h * 0.6 + (kind === 'tired' ? ry * 0.4 : 0)); ctx.lineTo(x, cy + h * 0.6); ctx.stroke(); ctx.restore(); return; }
  if (e.shape === 'shades') { ctx.save(); ctx.fillStyle = e.sclera ?? '#111114'; ctx.beginPath(); ctx.roundRect(x - 21, y - 13, 42, 30, [6, 6, 16, 16]); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 12, y - 4); ctx.lineTo(x - 4, y - 8); ctx.stroke(); if (side < 0) { ctx.strokeStyle = e.sclera ?? '#111114'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 20, y - 8); ctx.lineTo(x + 28, y - 8); ctx.stroke(); } ctx.restore(); return; }
  const path = () => { ctx.beginPath(); if (e.shape === 'lens') { ctx.moveTo(x - rx, cy); ctx.quadraticCurveTo(x, cy - ry * 2, x + rx, cy); ctx.quadraticCurveTo(x, cy + ry * 1.6, x - rx, cy); ctx.closePath(); } else if (e.shape === 'rect') ctx.roundRect(x - rx, cy - ry, rx * 2, ry * 2, e.r ?? 6); else ctx.ellipse(x, cy, rx, ry, (e.rot ?? 0) * side, 0, Math.PI * 2); };
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = e.sclera ?? '#ffffff'; ctx.fillRect(x - 40, y - 40, 80, 80);
  const px = x + side * (e.pdx ?? 1.5); const py = cy + (e.pdy ?? 1);
  if (e.iris) { ctx.fillStyle = e.iris; ctx.beginPath(); ctx.arc(px, py, (e.ir ?? 10) * k, 0, Math.PI * 2); ctx.fill(); }
  if (e.pupil) { ctx.fillStyle = e.pupil; ctx.beginPath(); ctx.arc(px, py, (e.pr ?? 5) * k, 0, Math.PI * 2); ctx.fill(); }
  for (const [dx, dy, r] of e.hl ?? []) { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.arc(px + dx, py + dy, r, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = SKIN; ctx.beginPath(); const top = cy - ry - 2;
  const lidOn = e.lid && !['sad', 'angry'].includes(kind); const lidF = kind === 'shock' && !EYESTYLE.shock ? e.lid * 0.25 : e.lid; // shock keeps the straight lid, raised
  if (lidOn) ctx.rect(x - 40, top - 40, 80, 40 + ry * 2 * lidF);
  if (kind === 'tired') ctx.rect(x - 40, top - 40, 80, 40 + ry * 1.05); else if (kind === 'smug') ctx.rect(x - 40, top - 40, 80, 40 + ry * 0.9);
  else if (kind === 'sad' || kind === 'angry') { const out = kind === 'sad' ? side : -side; ctx.moveTo(x - 40, top - 40); ctx.lineTo(x + 40, top - 40); ctx.lineTo(x + 40, top + (out > 0 ? ry * 0.95 : ry * 0.15)); ctx.lineTo(x - 40, top + (out > 0 ? ry * 0.15 : ry * 0.95)); ctx.closePath(); }
  ctx.fill(); if (DETAIL.blink > 0) ctx.fillRect(x - 40, y - 40, 80, 80 * DETAIL.blink);
  ctx.restore();
  if (e.outline) { ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = e.outline; path(); ctx.stroke(); ctx.restore(); }
  if (e.lash) { ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = e.lash; ctx.lineCap = 'round'; ctx.beginPath(); const ly = kind === 'tired' ? cy - ry * 0.05 : kind === 'smug' ? cy - ry * 0.2 : lidOn ? cy - ry + ry * 2 * lidF : e.gap != null ? cy - ry - e.gap : null;
    if (ly !== null) { ctx.moveTo(x - rx, ly); ctx.lineTo(x + rx, ly); } else if (kind === 'sad' || kind === 'angry') { const out = kind === 'sad' ? side : -side; ctx.moveTo(x - rx, top + (out > 0 ? ry * 0.15 : ry * 0.95)); ctx.lineTo(x + rx, top + (out > 0 ? ry * 0.95 : ry * 0.15)); } else if (e.shape === 'lens') { ctx.moveTo(x - rx, cy); ctx.quadraticCurveTo(x, cy - ry * 2, x + rx, cy); } else ctx.ellipse(x, cy, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke(); ctx.restore(); }
}

// Eye styles for skin-tone faces (c.eyeStyle): 'dot' small dark ovals, 'bean' tall glossy ovals,
// 'almond' a wider eye with a big iris and a dark upper lid. The lid shapes follow the expression.
function styledEye(ctx, x, y, side, kind, big) {
  const st = EYESTYLE; const ink = '#1d1714';
  const [rx, ry] = st === 'dot' ? (big ? [10, 13] : [7.5, 10]) : st === 'bean' || st === 'whiteBean' ? (big ? [13, 19] : [10, 15]) : (big ? [17, 15] : [16, 11]);
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 2, rx, ry, 0, 0, Math.PI * 2); ctx.clip();
  if (st === 'almond') {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 30, y - 30, 60, 60);
    const ir = big ? 8 : 9.5; ctx.fillStyle = IRIS ?? '#5a3a24'; ctx.beginPath(); ctx.arc(x + side, y + 3, ir, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x + side, y + 3, ir * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x + side + 3, y - 1, 2.4, 0, Math.PI * 2); ctx.fill();
  } else if (st === 'whiteBean') { // the glossy bean inverted: a white bean with a black dot
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 30, y - 30, 60, 60);
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x + side * 1.5, y + 2, big ? 4.5 : 5.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = ink; ctx.fillRect(x - 30, y - 30, 60, 60);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.arc(x + rx * 0.3, y - ry * 0.35, st === 'bean' ? 3.6 : 2.4, 0, Math.PI * 2); ctx.fill();
  }
  // lids in skin colour
  ctx.fillStyle = SKIN; ctx.beginPath();
  if (kind === 'tired') ctx.rect(x - 30, y - 30, 60, 30);
  else if (kind === 'smug') ctx.rect(x - 30, y - 30, 60, 28);
  else if (kind === 'sad' || kind === 'angry') { const out = kind === 'sad' ? side : -side; ctx.moveTo(x - 30, y - 30); ctx.lineTo(x + 30, y - 30); ctx.lineTo(x + 30, y + (out > 0 ? 0 : -14)); ctx.lineTo(x - 30, y + (out > 0 ? -14 : 0)); ctx.closePath(); }
  ctx.fill();
  if (DETAIL.blink > 0) { ctx.fillRect(x - 30, y - 30, 60, 60 * DETAIL.blink); }
  ctx.restore();
  if (st === 'almond') { // the dark upper lid line, following the lid
    ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath();
    if (kind === 'tired' || kind === 'smug') { ctx.moveTo(x - rx, y + 1); ctx.lineTo(x + rx, y + 1); }
    else if (kind === 'sad' || kind === 'angry') { const out = kind === 'sad' ? side : -side; const yo = (u) => (out > 0 ? (u > 0 ? -2 : -12) : (u > 0 ? -12 : -2)); ctx.moveTo(x - rx, y + yo(-1)); ctx.lineTo(x + rx, y + yo(1)); }
    else ctx.ellipse(x, y + 2, rx, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke(); ctx.restore();
  }
}

function mouth(ctx, x, y, kind, color = '#ffffff') {
  if (DETAIL.mouth !== null && DETAIL.mouth > 0.04) { // talking: an open mouth whose height follows the syllables
    const v = Math.min(1, DETAIL.mouth); const glad = true; const w = (kind === 'smile' || kind === 'grin' || kind === 'smirk' ? 17 : 14) - v * 3; const h = 3 + v * 15;
    ctx.save(); ctx.fillStyle = color; ctx.beginPath();
    if (glad) { ctx.moveTo(x - w - 2, y - 4); ctx.quadraticCurveTo(x, y + 2 - h * 0.1, x + w + 2, y - 4); ctx.quadraticCurveTo(x + w * 0.8, y - 2 + h * 1.6, x, y - 2 + h * 1.55); ctx.quadraticCurveTo(x - w * 0.8, y - 2 + h * 1.6, x - w - 2, y - 4); }
    else ctx.ellipse(x, y + 2, w, h * 0.75, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.fillStyle = 'rgba(0,30,10,0.75)'; ctx.beginPath(); ctx.ellipse(x, y + 1 + h * (glad ? 0.55 : 0.15), Math.max(2, w - 6), Math.max(0.5, h * (glad ? 0.55 : 0.5) - 3), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); return;
  }
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (kind === 'smile') { ctx.arc(x, y - 9, 16, rad(25), rad(155)); ctx.stroke(); }
  else if (kind === 'frown') { ctx.arc(x, y + 12, 14, rad(205), rad(335)); ctx.stroke(); }
  else if (kind === 'open') { ctx.ellipse(x, y + 2, 8, 11, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (kind === 'grin') { ctx.arc(x, y - 7, 18, 0, Math.PI); ctx.closePath(); ctx.fill(); }
  else if (kind === 'smirk') { ctx.moveTo(x - 12, y + 2); ctx.quadraticCurveTo(x + 4, y + 8, x + 15, y - 6); ctx.stroke(); }
  else if (kind === 'flat') { ctx.moveTo(x - 11, y); ctx.lineTo(x + 11, y); ctx.stroke(); }
  ctx.restore();
}

// short middle-part hair (curtains): volume on top, a centre part, two locks sweeping out to the temples, sheen strands
function middlePart(ctx, hx, hy, R, look) {
  const px = hx + Math.max(-1, Math.min(1, look)) * 10 + (Math.abs(look) > 1 ? look * 5 : 0); const top = hy - R - 26;
  const base = SKIN; const dark = SKIN; // same colour as the head; only the shine strands and rim show the hair
  ctx.save();
  // back and top volume
  ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(hx - R - 6, hy + 4); ctx.bezierCurveTo(hx - R - 14, hy - R, hx - 30, top - 8, px, top - 6); ctx.bezierCurveTo(hx + 30, top - 8, hx + R + 14, hy - R, hx + R + 6, hy + 4);
  ctx.lineTo(hx + R - 4, hy + 4); ctx.lineTo(hx - R + 4, hy + 4); ctx.closePath(); ctx.fill();
  // the two curtains
  for (const sd of [-1, 1]) {
    ctx.fillStyle = SKIN;
    ctx.beginPath(); ctx.moveTo(px, top + 2);
    ctx.bezierCurveTo(px + sd * 44, top - 10, hx + sd * (R + 20), hy - R + 2, hx + sd * (R + 9), hy - 6); // outer edge down to the temple
    ctx.quadraticCurveTo(hx + sd * (R + 4), hy + 14, hx + sd * (R - 12), hy + 6); // the tip curls in by the ear
    ctx.quadraticCurveTo(hx + sd * (R - 6), hy - 14, hx + sd * 46, hy - 26); // inner edge back up along the forehead
    ctx.bezierCurveTo(px + sd * 26, hy - 44, px + sd * 6, hy - R + 6, px + sd * 1, top + 14); ctx.closePath(); ctx.fill();
    // sheen strands following the sweep
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const k = i / 3; if (i % 2) continue; ctx.strokeStyle = `rgba(150,165,200,${0.26 - k * 0.12})`; ctx.lineWidth = 3 - k; ctx.beginPath();
      ctx.moveTo(px + sd * (4 + i * 5), top + 6 + i * 3); ctx.bezierCurveTo(px + sd * (30 + i * 6), top + 4 + i * 6, hx + sd * (R - 8 + i * 2), hy - R + 18 + i * 8, hx + sd * (R - 2 - i * 3), hy - 18 + i * 6); ctx.stroke(); }
    // one loose strand falling over the forehead
    ctx.strokeStyle = base; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + sd * 8, top + 16); ctx.quadraticCurveTo(px + sd * 26, hy - 40, px + sd * 20, hy - 22); ctx.stroke();
  }
  // the part line and a rim light on top
  ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, top + 2); ctx.lineTo(px, top + 16); ctx.stroke();
  ctx.strokeStyle = 'rgba(170,190,255,0.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy - 4, R + 11, rad(205), rad(262)); ctx.stroke();
  ctx.restore();
}

// Draws the head centred on (hx, hy). look is -1..1 (which way the face is turned).
function drawHead(ctx, c, hx, hy, exprName = 'neutral', look = 0) {
  if (c.exprMap?.[exprName]) exprName = c.exprMap[exprName]; // a character's own resting face (Berry: neutral -> happy)
  const e = EXPRESSIONS[exprName] ?? EXPRESSIONS.neutral;
  usePalette(c);
  const hair = c.hair ?? {};
  const R = HEAD_R;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  // hair that sits behind the head
  if (hair.type === 'long') {
    // two side locks falling past the shoulders, so the chin stays clear
    ctx.fillStyle = hair.color;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(hx + s * (R - 8) - 24, hy - R + 4, 48, R * 2 + 62, 24); ctx.fill(); }
  }
  if (hair.type === 'pony') {
    ctx.strokeStyle = hair.color; ctx.lineWidth = 30; ctx.beginPath();
    ctx.moveTo(hx - 30, hy - R + 6); ctx.quadraticCurveTo(hx - R - 46, hy - 10, hx - R - 14, hy + 78); ctx.stroke();
  }
  if (c.acc?.includes('headphones')) {
    ctx.strokeStyle = c.accent ?? '#ff7a1a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(hx, hy, R + 6, rad(200), rad(340)); ctx.stroke();
  }

  if (c.ears) { ctx.fillStyle = c.skinShade ?? shade(SKIN, -0.12); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * (R - 2), hy + 6, 13, 19, 0, 0, Math.PI * 2); ctx.fill(); } }
  if (hair.type === 'swept') { ctx.fillStyle = hair.color; ctx.beginPath(); ctx.moveTo(hx - R - 2, hy + 2); ctx.bezierCurveTo(hx - R - 12, hy - R - 6, hx + R + 12, hy - R - 6, hx + R + 2, hy + 2); ctx.lineTo(hx + R - 8, hy - 6); ctx.lineTo(hx - R + 8, hy - 6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(hx, hy, R, 0, Math.PI * 2); ctx.fill();
  if (c.stubble) { ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, R - 1, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = c.stubble; ctx.beginPath(); ctx.ellipse(hx + look * 9, hy + 58, R * 0.85, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

  // hair on top of the head
  const cap = (a0, a1, extra = 3) => { ctx.beginPath(); ctx.arc(hx, hy, R + extra, rad(a0), rad(a1)); ctx.closePath(); ctx.fill(); };
  ctx.fillStyle = hair.color ?? SKIN;
  if (DETAIL.on && DETAIL.hair === 'middle' && hair.type === 'tuft') middlePart(ctx, hx, hy, R, look);
  else if (hair.type === 'tuft') {
    ctx.fillStyle = SKIN;
    for (const [dx, h, w] of [[-20, 22, 15], [2, 34, 16], [24, 20, 14]]) {
      ctx.beginPath(); ctx.moveTo(hx + dx - w, hy - R + 12); ctx.quadraticCurveTo(hx + dx + 4, hy - R - h - 10, hx + dx + 10, hy - R - h); ctx.quadraticCurveTo(hx + dx + 8, hy - R - 6, hx + dx + w, hy - R + 12); ctx.closePath(); ctx.fill();
      if (DETAIL.on) { // a thin sheen along each spike and a small shadow where it meets the head
        ctx.save(); ctx.strokeStyle = 'rgba(165,185,235,0.3)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + dx - w * 0.45, hy - R + 6); ctx.quadraticCurveTo(hx + dx + 2, hy - R - h * 0.75, hx + dx + 8, hy - R - h + 3); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + dx + w * 0.55, hy - R + 8); ctx.quadraticCurveTo(hx + dx + 8, hy - R - h * 0.4, hx + dx + 9, hy - R - h * 0.8); ctx.stroke(); ctx.restore(); ctx.fillStyle = SKIN; }
    }
  } else if (hair.type === 'swept') { // thick dark hair swept up and back: a high hairline with temple corners, volume on top
    const top = hy - R - 34; ctx.fillStyle = hair.color; ctx.beginPath();
    ctx.moveTo(hx - R - 2, hy + 2); ctx.bezierCurveTo(hx - R - 10, hy - R + 6, hx - 44, top - 4, hx + 4, top);
    ctx.bezierCurveTo(hx + 52, top - 6, hx + R + 12, hy - R + 4, hx + R + 2, hy + 2);
    ctx.lineTo(hx + R - 4, hy - 6); ctx.quadraticCurveTo(hx + R - 12, hy - 30, hx + 40, hy - 34); // temple corner
    ctx.quadraticCurveTo(hx + 20, hy - 52, hx - 2, hy - 52); ctx.quadraticCurveTo(hx - 24, hy - 52, hx - 40, hy - 34);
    ctx.quadraticCurveTo(hx - R + 12, hy - 30, hx - R + 4, hy - 6); ctx.closePath(); ctx.fill();
    if (hair.rim) { ctx.save(); const rg = ctx.createLinearGradient(0, top - 6, 0, hy); rg.addColorStop(0, hair.rim); rg.addColorStop(0.55, hair.rim); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.strokeStyle = rg; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx - R - 2, hy + 2); ctx.bezierCurveTo(hx - R - 10, hy - R + 6, hx - 44, top - 4, hx + 4, top); ctx.bezierCurveTo(hx + 52, top - 6, hx + R + 12, hy - R + 4, hx + R + 2, hy + 2); ctx.stroke(); ctx.restore(); } // rim light so dark hair reads on a dark background
    ctx.strokeStyle = hair.shine ?? 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (const [a, b] of [[-26, -44], [-6, -14], [14, 20]]) { ctx.beginPath(); ctx.moveTo(hx + a, hy - 56); ctx.quadraticCurveTo(hx + a + 4, top + 10, hx + b, top + 6); ctx.stroke(); }
  } else if (hair.type === 'short') cap(212, 328);
  else if (hair.type === 'slick') cap(214, 336, 2);
  else if (hair.type === 'long' || hair.type === 'pony') cap(208, 332, 4);
  else if (hair.type === 'bun') { cap(210, 330); ctx.beginPath(); ctx.arc(hx, hy - R - 14, 24, 0, Math.PI * 2); ctx.fill(); }
  else if (hair.type === 'curly') {
    for (let a = 205; a <= 335; a += 18.5) { ctx.beginPath(); ctx.arc(hx + Math.cos(rad(a)) * (R - 2), hy + Math.sin(rad(a)) * (R - 2), 19, 0, Math.PI * 2); ctx.fill(); }
  }
  if (hair.beard) { ctx.fillStyle = hair.beard; ctx.beginPath(); ctx.arc(hx, hy, R + 2, rad(18), rad(162)); ctx.closePath(); ctx.fill(); }

  // hats
  if (c.acc?.includes('cap')) {
    ctx.fillStyle = c.accent ?? '#ff7a1a'; ctx.beginPath(); ctx.arc(hx, hy, R + 5, rad(207), rad(333)); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.roundRect(hx + (look >= 0 ? 6 : -R - 36), hy - 40, R + 30, 14, 7); ctx.fill();
  }
  if (c.acc?.includes('beanie')) {
    ctx.fillStyle = c.accent ?? '#ff7a1a'; ctx.beginPath(); ctx.arc(hx, hy, R + 6, rad(205), rad(335)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(c.accent ?? '#ff7a1a', -0.2); ctx.beginPath(); ctx.roundRect(hx - R - 2, hy - 46, (R + 2) * 2, 22, 10); ctx.fill();
  }
  if (c.acc?.includes('headphones')) {
    ctx.fillStyle = c.accent ?? '#ff7a1a';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(hx + s * (R + 2) - 11, hy - 20, 22, 44, 9); ctx.fill(); }
  }
  if (c.acc?.includes('earrings')) {
    ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 5;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + s * (R - 4), hy + 44, 9, 0, Math.PI * 2); ctx.stroke(); }
  }

  if (DETAIL.on) { const g = ctx.createRadialGradient(hx - R * 0.4, hy - R * 0.45, R * 0.1, hx, hy, R * 1.05); g.addColorStop(0, 'rgba(255,255,255,0.13)'); g.addColorStop(0.55, 'rgba(255,255,255,0.03)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(160,190,255,0.22)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, R - 2, rad(200), rad(260)); ctx.stroke(); }
  // face
  const fx = hx + look * 9; const fy = hy - 2;
  eye(ctx, fx - 24, fy, -1, e.eyes); eye(ctx, fx + 24, fy, 1, e.eyes);
  if (e.bags) {
    ctx.strokeStyle = '#7d7d8c'; ctx.lineWidth = 4;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + s * 24, fy + 6, 20, rad(35), rad(145)); ctx.stroke(); }
  }
  if (c.acc?.includes('glasses')) {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + s * 24, fy, 24, 0, Math.PI * 2); ctx.stroke(); }
  }
  if (c.brows) { // thick brows that follow the expression: [inner, outer] lift, positive = lower
    const lift = { angry: [9, -5], sad: [-9, 5], shock: [-10, -10], happy: [-3, -3], smug: [3, -6], tired: [2, 2] }[e.eyes] ?? [0, 0];
    ctx.strokeStyle = c.brows; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(fx + s * 10, fy - 30 + lift[0] * 0.7); ctx.quadraticCurveTo(fx + s * 26, fy - 33 + (lift[0] + lift[1]) * 0.35, fx + s * 40, fy - 30 + lift[1] * 0.7); ctx.stroke(); }
  }
  mouth(ctx, fx, hy + 36, e.mouth, c.mouthColor ?? (hair.beard ? BLACK : EYE)); // dark mouth reads on a beard
  if (e.tear) { ctx.fillStyle = '#6ec6ff'; ctx.beginPath(); ctx.moveTo(fx - 24, fy + 20); ctx.quadraticCurveTo(fx - 36, fy + 40, fx - 24, fy + 44); ctx.quadraticCurveTo(fx - 12, fy + 40, fx - 24, fy + 20); ctx.fill(); }
  if (e.sweat) { ctx.fillStyle = '#6ec6ff'; ctx.beginPath(); ctx.moveTo(hx + R - 6, hy - 44); ctx.quadraticCurveTo(hx + R - 20, hy - 20, hx + R - 6, hy - 14); ctx.quadraticCurveTo(hx + R + 8, hy - 20, hx + R - 6, hy - 44); ctx.fill(); }
  ctx.restore();
}

// ---- body --------------------------------------------------------------
const B = { thigh: 78, shin: 78, torso: 150, upArm: 72, foreArm: 68, shoulderX: 48, shoulderY: -138 };

function seg(x, y, side, limb, l1, l2) {
  const a1 = rad(limb[0]) * side; const a2 = rad(limb[0] + limb[1]) * side;
  const mx = x + Math.sin(a1) * l1; const my = y + Math.cos(a1) * l1;
  return { mx, my, ex: mx + Math.sin(a2) * l2, ey: my + Math.cos(a2) * l2 };
}

function stroke(ctx, pts, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.stroke();
}

// ---- detailed parts (DETAIL.on) -------------------------------------------
// a sleeve: dark outline, cloth, a soft highlight along the top, an elbow crease and a ribbed cuff
function sleeve(ctx, sh, a, color, far) {
  const base = far ? shade(color, -0.3) : color; const pts = [sh, [a.mx, a.my], [a.ex, a.ey]];
  stroke(ctx, pts, far ? shade(color, -0.55) : shade(color, -0.45), 34); stroke(ctx, pts, far ? shade(color, -0.3) : shade(color, -0.08), 29);
  const n = (p, q, d) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / L * d, (q[0] - p[0]) / L * d]; };
  const o1 = n(sh, [a.mx, a.my], -7); const o2 = n([a.mx, a.my], [a.ex, a.ey], -7);
  ctx.save(); ctx.globalAlpha = far ? 0.12 : 0.3; stroke(ctx, [[sh[0] + o1[0], sh[1] + o1[1]], [a.mx + (o1[0] + o2[0]) / 2, a.my + (o1[1] + o2[1]) / 2], [a.ex + o2[0], a.ey + o2[1]]], shade(color, 0.5), 7); ctx.restore();
  ctx.strokeStyle = shade(color, -0.4); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(a.mx, a.my, 9, Math.atan2(a.ey - a.my, a.ex - a.mx) + 2.2, Math.atan2(a.ey - a.my, a.ex - a.mx) + 3.4); ctx.stroke();
  const cu = (k) => [a.mx + (a.ex - a.mx) * k, a.my + (a.ey - a.my) * k];
  stroke(ctx, [cu(0.8), cu(0.97)], far ? shade(color, -0.45) : shade(color, -0.22), 30);
  ctx.save(); ctx.globalAlpha = 0.35; for (const k of [0.84, 0.89, 0.94]) { const p = cu(k); const q = n(cu(0.8), cu(0.97), 13); stroke(ctx, [[p[0] - q[0], p[1] - q[1]], [p[0] + q[0], p[1] + q[1]]], shade(color, -0.5), 1.5); } ctx.restore();
  void base;
}
// a hand: a rounded mitten pointing along the forearm, with a thumb and a soft highlight
function drawHand(ctx, a, far) {
  const ang = Math.atan2(a.ey - a.my, a.ex - a.mx); ctx.save(); ctx.translate(a.ex, a.ey); ctx.rotate(ang);
  ctx.fillStyle = far ? shade(SKIN.length === 7 ? SKIN : BLACK, 0.05) : SKIN; ctx.beginPath(); ctx.ellipse(5, 0, 17, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -12, 7, 5, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.ellipse(6, -5, 9, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// a leg: outline, cloth, highlight, knee crease, hem; a shoe with a sole, a toe cap and laces
function leg(ctx, hip, l, pants, shoes, far, dir = 1) {
  const pts = [hip, [l.mx, l.my], [l.ex, l.ey - 8]];
  stroke(ctx, pts, shade(pants, far ? -0.6 : -0.45), 34); stroke(ctx, pts, far ? shade(pants, -0.3) : pants, 29);
  ctx.save(); ctx.globalAlpha = far ? 0.1 : 0.22; stroke(ctx, [[hip[0] - 6 * dir, hip[1]], [l.mx - 6 * dir, l.my], [l.ex - 6 * dir, l.ey - 14]], shade(pants, 0.5), 6); ctx.restore();
  ctx.strokeStyle = shade(pants, -0.45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(l.mx - 8, l.my - 2); ctx.quadraticCurveTo(l.mx, l.my + 5, l.mx + 8, l.my - 2); ctx.stroke();
  const sh = shoes ?? '#ffffff'; const sx = l.ex + 10 * dir; const sy = l.ey - 4;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(sx, sy + 9, 28, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = far ? shade(sh, -0.3) : sh; ctx.beginPath(); ctx.ellipse(sx, sy, 27, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = shade(sh, far ? -0.5 : -0.3); ctx.beginPath(); ctx.ellipse(sx, sy + 8, 28, 5, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(sx + 10 * dir, sy - 5, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = shade(sh, -0.35); ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sx - 9 + i * 6, sy - 11); ctx.lineTo(sx - 5 + i * 6, sy - 5); ctx.stroke(); }
}
// the hoodie body: shaded cloth, side shadow, ribbed hem, kangaroo pocket with stitching, cords with metal tips
function hoodieBody(ctx, t, prof) {
  const T = -B.torso; const col = t.color;
  const body = () => { ctx.beginPath(); ctx.moveTo(-34, T - 6); ctx.quadraticCurveTo(-58, T - 4, -56, T + 22); ctx.lineTo(-47, 4); ctx.quadraticCurveTo(0, 20, 47, 4); ctx.lineTo(56, T + 22); ctx.quadraticCurveTo(58, T - 4, 34, T - 6); ctx.closePath(); };
  ctx.save(); body(); ctx.fillStyle = shade(col, -0.45); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(0, 0); ctx.scale(0.94, 0.97); ctx.translate(0, 2); body(); ctx.clip();
  const g = ctx.createLinearGradient(-60, T, 60, 10); g.addColorStop(0, shade(col, 0.12)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, -0.25)); ctx.fillStyle = g; ctx.fillRect(-70, T - 20, 140, 200);
  const sg = ctx.createLinearGradient(20, 0, 62, 0); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,0.28)'); ctx.fillStyle = sg; ctx.fillRect(20, T - 20, 50, 200);
  const hg = ctx.createRadialGradient(0, T - 4, 4, 0, T, 60); hg.addColorStop(0, 'rgba(0,0,0,0.35)'); hg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = hg; ctx.fillRect(-70, T - 20, 140, 80);
  // folds
  ctx.globalAlpha = 0.18; ctx.strokeStyle = shade(col, -0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, T + 40); ctx.quadraticCurveTo(-30, T + 70, -38, T + 96); ctx.moveTo(36, T + 50); ctx.quadraticCurveTo(28, T + 80, 34, T + 100); ctx.stroke(); ctx.globalAlpha = 1;
  // ribbed hem
  ctx.fillStyle = shade(col, -0.18); ctx.fillRect(-70, -16, 140, 40); ctx.strokeStyle = shade(col, -0.38); ctx.lineWidth = 1.5; for (let x = -60; x <= 60; x += 6) { ctx.beginPath(); ctx.moveTo(x, -14); ctx.lineTo(x, 16); ctx.stroke(); }
  ctx.restore();
  // pocket
  const px = prof ? 18 : 0; ctx.fillStyle = shade(col, -0.1); ctx.beginPath(); ctx.moveTo(px - 34, -60); ctx.lineTo(px + 34, -60); ctx.lineTo(px + 44, -22); ctx.quadraticCurveTo(px, -18, px - 44, -22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = shade(col, -0.35); ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(px - 30, -56); ctx.lineTo(px + 30, -56); ctx.lineTo(px + 39, -25); ctx.moveTo(px - 30, -56); ctx.lineTo(px - 39, -25); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = shade(col, -0.45); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(px - 34, -60); ctx.lineTo(px - 44, -22); ctx.moveTo(px + 34, -60); ctx.lineTo(px + 44, -22); ctx.stroke();
  // neckline and cords
  ctx.fillStyle = shade(col, -0.35); ctx.beginPath(); ctx.ellipse(prof ? 14 : 0, T - 2, 26, 10, 0, 0, Math.PI); ctx.fill();
  const cords = prof ? [38] : [-13, 13];
  for (const x of cords) { const sw = (DETAIL.sway ?? 0) * 3; ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 1, T + 4); ctx.quadraticCurveTo(x + 3 + sw, T + 24, x + 1 + sw, T + 44); ctx.stroke();
    ctx.strokeStyle = '#f1f3f5'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(x, T + 2); ctx.quadraticCurveTo(x + 2 + sw, T + 22, x + sw, T + 40); ctx.stroke();
    ctx.fillStyle = '#868e96'; ctx.beginPath(); ctx.roundRect(x - 3 + sw, T + 38, 6, 10, 2); ctx.fill(); }
}
function drawArm(ctx, c, side, limb) {
  const top = c.top; const a = seg(side * B.shoulderX, B.shoulderY, side, limb, B.upArm, B.foreArm);
  const sx = side * B.shoulderX;
  if (top.sleeves === 'short') {
    stroke(ctx, [[sx, B.shoulderY], [a.mx, a.my], [a.ex, a.ey]], SKIN, 15);
    stroke(ctx, [[sx, B.shoulderY], [(sx + a.mx) / 2, (B.shoulderY + a.my) / 2]], top.color, 32);
  } else if (DETAIL.on) { sleeve(ctx, [sx, B.shoulderY], a, top.color, false); drawHand(ctx, a); return a;
  } else {
    stroke(ctx, [[sx, B.shoulderY], [a.mx, a.my], [a.ex, a.ey]], top.color, 30);
  }
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(a.ex, a.ey, 15, 0, Math.PI * 2); ctx.fill();
  if (c.acc?.includes('watch') && side === -1) {
    const wx = a.mx + (a.ex - a.mx) * 0.8; const wy = a.my + (a.ey - a.my) * 0.8;
    ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.arc(wx, wy, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff7dc'; ctx.beginPath(); ctx.arc(wx, wy, 6, 0, Math.PI * 2); ctx.fill();
  }
  return a;
}

function drawTorso(ctx, c, prof = false) {
  const t = c.top; const T = -B.torso;
  if (DETAIL.on && t.type === 'hoodie') { hoodieBody(ctx, t, prof); return; }
  ctx.fillStyle = t.color; ctx.beginPath();
  ctx.moveTo(-34, T - 6); ctx.quadraticCurveTo(-58, T - 4, -56, T + 22);
  if (t.type === 'dress') { ctx.lineTo(-46, -20); ctx.lineTo(-78, 74); ctx.quadraticCurveTo(0, 90, 78, 74); ctx.lineTo(46, -20); }
  else { ctx.lineTo(-45, 4); ctx.quadraticCurveTo(0, 20, 45, 4); }
  ctx.lineTo(56, T + 22); ctx.quadraticCurveTo(58, T - 4, 34, T - 6); ctx.closePath(); ctx.fill();

  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (t.type === 'hoodie') {
    ctx.fillStyle = shade(t.color, -0.22); ctx.beginPath(); ctx.roundRect(-30, -52, 60, 34, 12); ctx.fill();
    stroke(ctx, [[-13, T + 2], [-13, T + 38]], '#ffffff', 5); stroke(ctx, [[13, T + 2], [13, T + 38]], '#ffffff', 5);
  } else if (t.type === 'blazer') {
    ctx.fillStyle = t.shirt ?? '#ffffff'; ctx.beginPath(); ctx.moveTo(-20, T - 6); ctx.lineTo(20, T - 6); ctx.lineTo(0, T + 74); ctx.closePath(); ctx.fill();
    if (t.open && !DETAIL.marker) { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-9, T - 6); ctx.lineTo(9, T - 6); ctx.lineTo(0, T + 16); ctx.closePath(); ctx.fill(); ctx.fillStyle = shade(t.shirt ?? '#ffffff', -0.06); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 8, T - 10); ctx.lineTo(s * 26, T - 6); ctx.lineTo(s * 6, T + 24); ctx.closePath(); ctx.fill(); } }
    stroke(ctx, [[-22, T - 6], [0, T + 76], [22, T - 6]], shade(t.color, -0.3), 7);
    if (t.tie) { ctx.fillStyle = t.tie; ctx.beginPath(); ctx.moveTo(0, T - 2); ctx.lineTo(10, T + 12); ctx.lineTo(4, T + 62); ctx.lineTo(0, T + 70); ctx.lineTo(-4, T + 62); ctx.lineTo(-10, T + 12); ctx.closePath(); ctx.fill(); }
  } else if (t.type === 'turtleneck') {
    ctx.fillStyle = shade(t.color, 0.14); ctx.beginPath(); ctx.roundRect(-24, T - 20, 48, 24, 9); ctx.fill();
  } else if (t.type === 'shirt') {
    stroke(ctx, [[0, T + 2], [0, 6]], shade(t.color, -0.18), 4);
    ctx.fillStyle = shade(t.color, 0.25); ctx.beginPath(); ctx.moveTo(-22, T - 8); ctx.lineTo(0, T + 16); ctx.lineTo(22, T - 8); ctx.closePath(); ctx.fill();
    if (t.tie) { ctx.fillStyle = t.tie; ctx.beginPath(); ctx.moveTo(0, T + 6); ctx.lineTo(9, T + 18); ctx.lineTo(4, T + 70); ctx.lineTo(0, T + 78); ctx.lineTo(-4, T + 70); ctx.lineTo(-9, T + 18); ctx.closePath(); ctx.fill(); }
  } else if (t.type === 'tee' && t.print) {
    ctx.fillStyle = t.print; ctx.beginPath(); ctx.arc(0, T + 58, 17, 0, Math.PI * 2); ctx.fill();
  } else if (t.type === 'cardigan') {
    ctx.fillStyle = t.shirt ?? '#ffffff'; ctx.beginPath(); ctx.roundRect(-15, T - 6, 30, B.torso + 6, 6); ctx.fill();
  }
  if (c.acc?.includes('chain')) { ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, T - 4, 26, rad(20), rad(160)); ctx.stroke(); }
  if (c.acc?.includes('pocketSquare')) { ctx.fillStyle = shade(t.color, -0.28); ctx.fillRect(14, T + 64, 30, 4); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(16, T + 64); ctx.lineTo(42, T + 58); ctx.lineTo(42, T + 64); ctx.closePath(); ctx.fill(); }
  if (c.acc?.includes('badge')) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(18, T + 30, 22, 28, 4); ctx.fill(); }
}

// opts: x, y (feet), s (scale), pose (name or object), expr, look (-1..1), flip
function drawCharacter(ctx, c, opts = {}) {
  const p = typeof opts.pose === 'string' ? POSES[opts.pose] : (opts.pose ?? POSES.stand);
  usePalette(c);
  const s = opts.s ?? 1;
  const hipH = Math.max(
    B.thigh * Math.cos(rad(p.legL[0])) + B.shin * Math.cos(rad(p.legL[0] + p.legL[1])),
    B.thigh * Math.cos(rad(p.legR[0])) + B.shin * Math.cos(rad(p.legR[0] + p.legR[1])),
  ) - (p.drop ?? 0);

  ctx.save();
  ctx.translate(opts.x ?? 0, opts.y ?? 0); ctx.scale(s * (opts.flip ? -1 : 1), s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.ellipse(0, 6, 92, 13, 0, 0, Math.PI * 2); ctx.fill();

  // legs
  const dress = c.top.type === 'dress';
  // profile (opts.profile): seen from the side, facing +x. Limb angles are then plain: positive = forward.
  // The far leg and arm are drawn first and a little darker, so the two sides read as one in front of the other.
  const prof = !!opts.profile;
  for (const [side, limb] of [[-1, p.legL], [1, p.legR]]) {
    if (prof && DETAIL.on) { const l = seg(side * 4, -hipH, 1, limb, B.thigh, B.shin); leg(ctx, [side * 4, -hipH], l, c.pants, c.shoes, side < 0, 1); continue; }
    if (!prof && DETAIL.on && !dress) { const l = seg(side * 22, -hipH, side, limb, B.thigh, B.shin); leg(ctx, [side * 22, -hipH], l, c.pants, c.shoes, false, side); continue; }
    if (prof) { const l = seg(side * 4, -hipH, 1, limb, B.thigh, B.shin); const far = side < 0;
      stroke(ctx, [[side * 4, -hipH], [l.mx, l.my], [l.ex, l.ey - 8]], far ? shade(c.pants, -0.3) : c.pants, 30);
      ctx.fillStyle = far ? shade(c.shoes ?? '#ffffff', -0.25) : (c.shoes ?? '#ffffff'); ctx.beginPath(); ctx.ellipse(l.ex + 12, l.ey - 4, 27, 14, 0, 0, Math.PI * 2); ctx.fill(); continue; }
    const l = seg(side * 22, -hipH, side, limb, B.thigh, B.shin);
    stroke(ctx, [[side * 22, -hipH], [l.mx, l.my], [l.ex, l.ey - 8]], dress ? SKIN : c.pants, dress ? 15 : 30);
    ctx.fillStyle = c.shoes ?? '#ffffff'; ctx.beginPath(); ctx.ellipse(l.ex + side * 10, l.ey - 4, 27, 14, 0, 0, Math.PI * 2); ctx.fill();
  }

  // upper body leans around the hips
  ctx.translate(0, -hipH); ctx.rotate(rad(p.lean ?? 0));
  if (c.top.type === 'hoodie' && DETAIL.on) { // the hood lies bunched behind the neck: outer shell, a lighter fold, a dark lining
    const hc = c.top.color; const hx = prof ? -14 : 0; ctx.fillStyle = shade(hc, -0.42); ctx.beginPath(); ctx.ellipse(hx, -B.torso - 14, 60, 33, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = shade(hc, -0.12); ctx.beginPath(); ctx.ellipse(hx, -B.torso - 16, 54, 27, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = shade(hc, -0.62); ctx.beginPath(); ctx.ellipse(hx + (prof ? 8 : 0), -B.torso - 12, 36, 15, 0, 0, Math.PI * 2); ctx.fill();
  } else if (c.top.type === 'hoodie') { ctx.fillStyle = shade(c.top.color, -0.25); ctx.beginPath(); ctx.ellipse(0, -B.torso - 12, 56, 30, 0, 0, Math.PI * 2); ctx.fill(); }
  stroke(ctx, [[0, -B.torso + 6], [0, -B.torso - 30]], SKIN, 16); // neck
  let hand;
  if (prof) {
    const arm = (limb, far) => { const a = seg(0, B.shoulderY + 4, 1, limb, B.upArm, B.foreArm); if (DETAIL.on) { sleeve(ctx, [0, B.shoulderY + 4], a, c.top.color, far); drawHand(ctx, a, far); return a; } stroke(ctx, [[0, B.shoulderY + 4], [a.mx, a.my], [a.ex, a.ey]], far ? shade(c.top.color, -0.3) : c.top.color, 30); ctx.fillStyle = far ? shade(SKIN, -0.3) : SKIN; ctx.beginPath(); ctx.arc(a.ex, a.ey, 15, 0, Math.PI * 2); ctx.fill(); return a; };
    arm(p.armL, true); ctx.save(); ctx.scale(0.62, 1); drawTorso(ctx, c, true); ctx.restore(); hand = arm(p.armR, false);
  } else {
    drawTorso(ctx, c);
    drawArm(ctx, c, -1, p.armL);
    hand = drawArm(ctx, c, 1, p.armR);
  }
  if (opts.prop === 'phone') { ctx.fillStyle = '#2b2f3a'; ctx.beginPath(); ctx.roundRect(hand.ex - 16, hand.ey - 40, 32, 54, 7); ctx.fill(); ctx.fillStyle = '#9fd8ff'; ctx.beginPath(); ctx.roundRect(hand.ex - 12, hand.ey - 35, 24, 42, 4); ctx.fill(); }

  // head tilts around the neck
  ctx.translate(0, -B.torso); ctx.rotate(rad(p.tilt ?? 0));
  drawHead(ctx, c, prof ? 6 : 0, -70, opts.expr ?? 'neutral', prof ? 2.6 : (opts.look ?? 0));
  ctx.restore();
}

// ---- the cast ----------------------------------------------------------
// The hero keeps the same hair tuft and orange accent in both versions so viewers always recognise him.
const CAST = {
  heroBefore: {
    name: 'KAI', role: 'Before: broke, tired, stuck',
    hair: { type: 'tuft' }, eye: '#39ff14', eyeGlow: true, top: { type: 'hoodie', color: '#8b919c' }, pants: '#5d6470', shoes: '#d9d4c7',
  },
  heroAfter: {
    name: 'KAI', role: 'After: built it himself',
    hair: { type: 'tuft' }, eye: '#39ff14', eyeGlow: true, top: { type: 'blazer', color: '#1f2a44', shirt: '#ff7a1a' }, pants: '#1f2a44', shoes: '#ffffff',
    acc: ['watch'],
  },
  ex: {
    name: 'MAYA', role: 'The ex. Left him when he was broke.',
    hair: { type: 'long', color: '#8a4b2a' }, top: { type: 'dress', color: '#d6336c' }, shoes: '#d6336c', acc: ['earrings'],
  },
  friend: {
    name: 'DEX', role: 'The "friend" who laughs at the idea.',
    hair: { type: 'short', color: '#3b3b46' }, top: { type: 'tee', color: '#2f9e44', sleeves: 'short', print: '#ffffff' }, pants: '#3a4a6b', shoes: '#ffffff',
    acc: ['cap', 'chain'], accent: '#e03131',
  },
  boss: {
    name: 'MR. GRAVES', role: 'The boss. "You will never be more than this."',
    hair: { type: 'slick', color: '#b9bcc4' }, top: { type: 'blazer', color: '#4a4f5a', shirt: '#ffffff', tie: '#a61e4d' }, pants: '#4a4f5a', shoes: '#22252b',
    acc: ['glasses'],
  },
  mom: {
    name: 'MOM', role: 'Loves him. Begs him to get a real job.',
    hair: { type: 'bun', color: '#c9c3bd' }, top: { type: 'cardigan', color: '#7c5cbf', shirt: '#f3e9ff' }, pants: '#6b5d54', shoes: '#f3e9ff',
    acc: ['glasses'],
  },
  uncle: {
    name: 'UNCLE RAY', role: 'Family critic at every dinner.',
    hair: { type: 'short', color: '#6e5a48', beard: '#6e5a48' }, top: { type: 'shirt', color: '#c2702b', sleeves: 'short' }, pants: '#5a4634', shoes: '#3a2c20',
  },
  believer: {
    name: 'SAM', role: 'The one friend who believes. First customer.',
    hair: { type: 'curly', color: '#2b2b33' }, top: { type: 'hoodie', color: '#1c7ed6' }, pants: '#343a40', shoes: '#ffffff',
    acc: ['headphones'], accent: '#ffd43b',
  },
  nora: {
    name: 'NORA', role: 'The tired recruiter who tells the truth.',
    hair: { type: 'short', color: '#3a2a4a' }, top: { type: 'blazer', color: '#0c8599', shirt: '#ffffff' }, pants: '#22303a', shoes: '#1b1b1f',
    acc: ['badge', 'earrings'],
  },
  berry: {
    name: 'BERRY', role: 'The host. Talks to you, shows you how.',
    skin: '#e8c3a3', skinShade: '#d9ab88', eye: '#ffffff', iris: '#5a3a24', eyeStyle: { rx: 15, ry: 15, iris: '#4a2c1a', ir: 10, pupil: '#110b08', pr: 5, lid: 0.38, lash: 5, hl: [[3, -1, 2.4]], shock: { lid: 0, gap: 7, ir: 6, pr: 3.5, hl: [[2, -2, 1.6]] } }, exprMap: { neutral: 'happy', smile: 'happy' }, mouthColor: '#7a3b34', stubble: 'rgba(70,52,44,0.16)', ears: true,
    hair: { type: 'swept', color: '#1a1513' }, top: { type: 'blazer', color: '#2350b0', shirt: '#ffffff', open: true }, pants: '#1b2a4a', shoes: '#3a2418',
    acc: ['pocketSquare'],
  },
  berryCasual: {
    name: 'BERRY', role: 'Same host, at home.',
    skin: '#e8c3a3', skinShade: '#d9ab88', eye: '#ffffff', iris: '#5a3a24', eyeStyle: { rx: 15, ry: 15, iris: '#4a2c1a', ir: 10, pupil: '#110b08', pr: 5, lid: 0.38, lash: 5, hl: [[3, -1, 2.4]], shock: { lid: 0, gap: 7, ir: 6, pr: 3.5, hl: [[2, -2, 1.6]] } }, exprMap: { neutral: 'happy', smile: 'happy' }, mouthColor: '#7a3b34', stubble: 'rgba(70,52,44,0.16)', ears: true,
    hair: { type: 'swept', color: '#1a1513' }, top: { type: 'hoodie', color: '#2350b0' }, pants: '#2b3140', shoes: '#f1f1f1',
  },
  mentor: {
    name: 'THE MENTOR', role: 'The creator in the video that starts it all.',
    hair: { type: 'bald', beard: '#6a6a78' }, top: { type: 'turtleneck', color: '#16181d' }, pants: '#2b2f3a', shoes: '#ffffff',
    acc: ['watch'],
  },
};

module.exports = { BLACK, EXPRESSIONS, POSES, CAST, HEAD_R, shade, drawHead, drawCharacter, DETAIL };
