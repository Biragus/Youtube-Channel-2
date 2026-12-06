// CAN 200 BALLS BREAK OUT BEFORE 1 BALL THAT GETS FASTER EVERY BOUNCE? (faster balls hit harder)
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 200 BALLS BREAK OUT', 'BEFORE 1 BALL THAT SPEEDS UP?'], warp: 2.6, winner: 1, margin: 0.06, target: 28,
  sides: [{ name: '200 BALLS', sub: 'SAME SPEED', color: ['#22d3ee', '#0e7490'], stat: 'balls', arena: { size: 400, r: 7, balls: 200, speed: 600, seed: 3 } },
    { name: '1 BALL', sub: '+6% SPEED EVERY BOUNCE', color: ['#fb923c', '#9a3412'], stat: 'speed', arena: { size: 400, r: 11, balls: 1, speed: 200, speedMul: 1.06, maxSpeed: 30000, seed: 7 } }] });
