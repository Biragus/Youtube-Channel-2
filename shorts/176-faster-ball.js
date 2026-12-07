// CAN 40 BALLS BREAK OUT BEFORE 1 BALL THAT GETS 5X FASTER EVERY BOUNCE? It starts crawling; a few bounces later it's a blur
// (capped at a top speed so it stays inside the cage). 1 hit = 1 HP.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 50 BALLS BREAK OUT', 'BEFORE 1 BALL ×5 FASTER?'], winner: 1, margin: 0.015,
  sides: [{ name: '50 BALLS', sub: 'SAME SPEED', color: ['#22d3ee', '#0e7490'], stat: 'balls', arena: { size: 400, r: 7, balls: 50, speed: 300, seed: 3 } },
    { name: '1 BALL', sub: '×5 SPEED EVERY BOUNCE', color: ['#fb923c', '#9a3412'], stat: 'speed', arena: { size: 400, r: 10, balls: 1, speed: 40, speedMul: 5, maxSpeed: 24000, seed: 7 } }] });
