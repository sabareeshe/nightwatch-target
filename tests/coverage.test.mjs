import test from 'node:test';
import assert from 'node:assert/strict';
import { uncovered } from '../src/coverage.ts';

const range = (start, end) => ({start, end});
const window = range(60, 120);
test('combines overlaps and adjacent shifts, clips to window, preserves input', () => {
  const shifts = Object.freeze([range(107, 125), range(10, 70), range(80, 100), range(84, 86), range(100, 105)]);
  assert.deepEqual(uncovered(window, shifts), [range(70, 80), range(105, 107)]);
});
test('handles full coverage and no coverage', () => {
  assert.deepEqual(uncovered(window, [range(0, 1440)]), []);
  assert.deepEqual(uncovered(window, []), [window]);
  assert.deepEqual(uncovered(window, [range(0, 60), range(120, 140)]), [window]);
});
test('validates every input, even beyond the window', () => {
  for (const bad of [range(-1, 8), range(10, 10), range(15, 12), range(120, 1441), range(63.5, 81), range(0, NaN)]) {
    assert.throws(() => uncovered(bad, []), RangeError);
    assert.throws(() => uncovered(window, [range(0, 1440), bad]), RangeError);
  }
});
