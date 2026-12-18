export interface Shift { start: number; end: number }

/** Return uncovered half-open minute intervals within one day. */
export function uncovered(window: Shift, shifts: readonly Shift[]): Shift[] {
  function validate({start, end}: Shift): void {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > 1440 || start >= end) {
      throw new RangeError('Expected a nonempty minute range within one day');
    }
  }
  validate(window);
  shifts.forEach(validate);
  const gaps: Shift[] = [];
  let cursor = window.start;
  for (const shift of [...shifts].sort((a, b) => a.start - b.start)) {
    if (shift.end <= cursor) continue;
    if (shift.start >= window.end) break;
    if (shift.start > cursor) gaps.push({start: cursor, end: shift.start});
    cursor = Math.max(cursor, shift.end);
  }
  if (cursor < window.end) gaps.push({start: cursor, end: window.end});
  return gaps;
}
