import test from 'node:test';
import assert from 'node:assert';
import { nextBall, points } from './game.js';
test('scoring', () => { assert.equal(points(0, 5), 10); assert.equal(points(1, 5), 3); assert.equal(points(2, 5), 0); });
test('totals and legal balls stay consistent', () => {
  let p = null, total = 0, legal = 0;
  do { p = nextBall(p); total += p.runs; legal += p.extra ? 0 : 1; assert.equal(p.total, total); assert.equal(p.legal, legal); } while (!p.end);
});
