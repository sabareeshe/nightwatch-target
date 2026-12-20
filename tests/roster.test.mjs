import test from 'node:test';
import assert from 'node:assert/strict';
import { roleCoverageGaps, validateRoster } from '../src/coverage.ts';

const staff = [
  { id:'a', name:'Avery Chen', roles:['commander','operator'], availability:[{start:480,end:960}], maxDailyMinutes:480 },
  { id:'b', name:'Morgan Patel', roles:['medic'], availability:[{start:540,end:900}], maxDailyMinutes:360 },
];
const assignment = (employeeId, role, start, end) => ({employeeId, role, start, end});

test('valid assignments respect qualifications, availability and daily limit', () => {
  assert.deepEqual(validateRoster(staff, [assignment('a','commander',480,720), assignment('a','operator',720,960)]), []);
});

test('reports each assignment defect and daily minutes over limit', () => {
  const issues = validateRoster(staff, [
    assignment('a','medic',480,600), assignment('a','commander',550,700),
    assignment('b','medic',480,900), assignment('ghost','operator',600,660),
  ]);
  assert.deepEqual(issues.map(issue => issue.type), ['unqualified','overlap','unavailable','unknown-employee','daily-limit']);
});

test('reports coverage gaps independently for each required role', () => {
  assert.deepEqual(roleCoverageGaps({start:480,end:720}, ['commander','medic'], [assignment('a','commander',480,600), assignment('b','medic',540,720)]), [
    {start:600,end:720,role:'commander'}, {start:480,end:540,role:'medic'},
  ]);
});

test('rejects duplicate identities, invalid employee limits and malformed availability', () => {
  assert.throws(() => validateRoster([staff[0], staff[0]], []), /unique/);
  assert.throws(() => validateRoster([{...staff[0], maxDailyMinutes:0}], []), RangeError);
  assert.throws(() => validateRoster([{...staff[0], availability:[{start:100,end:100}]}], []), RangeError);
});
