// Thumbnails for video 01 -> out/thumbnail-a.png ("THE LAZY WAY") and out/thumbnail-b.png ("IT'S POSSIBLE?").
// One big generic revenue dashboard (no platform logo). The words sit inside the chart, top left,
// above the flat start of the line, which only climbs once it is past the text.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const L = 70, R = 1850, TOP = 50, BOT = 1030; // card
const CL = 150, CR = 1770, CB = 960, CH = 560; // chart area
const PTS = [0.04, 0.06, 0.05, 0.08, 0.07, 0.1, 0.12, 0.15, 0.24, 0.36, 0.5, 0.66, 0.82, 0.97];

function scene(line1, line2, col2) {
  return () => {
    const c = K.ctx();
    K.bg('#14301f', '#05080a', 960, 540, 1300);
    K.card(L + 16, TOP + 22, R - L, BOT - TOP, 'rgba(0,0,0,0.45)', 40);
    K.card(L, TOP, R - L, BOT - TOP, '#ffffff', 40);
    K.T('Estimated revenue', CL, 130, 46, '#5f6368', { weight: 700, align: 'left' });
    K.T('Last 28 days', CR, 130, 40, '#9aa0a6', { weight: 600, align: 'right' });
    K.T('$27,480', CL - 6, 250, 160, '#0d0f16', { weight: 900, align: 'left' });
    const pw = 230, px = CL + K.textWidth('$27,480', 160, false, 0) + 50;
    K.card(px, 205, pw, 90, '#e6f4ea', 45); K.T('▲ 312%', px + pw / 2, 251, 50, '#188038', { weight: 900 });
    // chart
    const X = (i) => CL + (i / (PTS.length - 1)) * (CR - CL); const Y = (v) => CB - v * CH;
    c.strokeStyle = '#eceef1'; c.lineWidth = 3;
    for (let g = 0; g < 4; g++) { c.beginPath(); c.moveTo(CL, CB - g * (CH / 3)); c.lineTo(CR, CB - g * (CH / 3)); c.stroke(); }
    const grad = c.createLinearGradient(0, CB - CH, 0, CB); grad.addColorStop(0, 'rgba(52,168,83,0.45)'); grad.addColorStop(1, 'rgba(52,168,83,0.02)');
    c.beginPath(); c.moveTo(X(0), CB); PTS.forEach((v, i) => c.lineTo(X(i), Y(v))); c.lineTo(X(PTS.length - 1), CB); c.closePath(); c.fillStyle = grad; c.fill();
    c.beginPath(); PTS.forEach((v, i) => (i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v))));
    c.strokeStyle = '#34a853'; c.lineWidth = 16; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
    const ex = X(PTS.length - 1), ey = Y(PTS[PTS.length - 1]); K.circle(ex, ey, 24, '#34a853'); K.circle(ex, ey, 11, '#ffffff');
    // the words, inside the chart on the left
    K.T(line1, CL, 485, 170, '#0d0f16', { weight: 900, align: 'left', spacing: 2 });
    K.T(line2, CL, 660, 170, col2, { weight: 900, align: 'left', spacing: 2, stroke: '#0d0f16', strokeWidth: 22 });
  };
}
render(path.join(__dirname, 'out', 'thumbnail-a.png'), scene('THE', 'LAZY WAY', '#ff8a3d'));
render(path.join(__dirname, 'out', 'thumbnail-b.png'), scene("IT'S", 'POSSIBLE?', '#3ddc97'));
