// CAN 1 DOUBLING BALL BREAK 3 CAGES BEFORE 300 BALLS BREAK 1? Each cage has its own HP (inner weakest, outer strongest).
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 1 BALL BREAK 3 CAGES', 'BEFORE 300 BALLS BREAK 1?'], winner: 1, margin: 0.015, pitch: [1500, 820],
  sides: [{ name: '300 BALLS', sub: 'ONE CAGE', color: ['#a3e635', '#3f6212'], stat: 'balls', arena: { size: 400, r: 6, balls: 300, speed: 250, seed: 3 } },
    { name: '1 BALL', sub: 'DOUBLES EVERY BOUNCE', color: ['#c084fc', '#6b21a8'], stat: 'balls', layerFrac: [0.05, 0.2, 0.75], arena: { r: 4, balls: 1, speed: 120, clone: 1, seed: 5, layers: [{ size: 160 }, { size: 280 }, { size: 400 }] } }] });
