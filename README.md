# Nightwatch daily roster

A dependency-free TypeScript daily watch roster planner. Shifts and availability use half-open intervals of whole minutes from midnight (`0`–`1440`); adjacent shifts do not overlap. The built-in role set is commander, medic, operator and technician.

`validateRoster(employees, assignments)` validates unique, named staff, known nonduplicate qualifications, valid availability and daily limits. It returns issues for unknown employees, missing qualifications, assignments outside availability, employee overlap and total assigned minutes above the employee's limit. Invalid roster data such as malformed intervals or employee limits throws `RangeError`/`TypeError`. `roleCoverageGaps(window, requiredRoles, assignments)` reports uncovered minutes independently for each required role. These are planning utilities, not labor-law or safety compliance certification.

From this directory with Node 24+ and npm installed:

```
npm ci --ignore-scripts
npm run build
npm test
npm start
```

The demo prints a realistic fictional day roster and role-specific gaps. Build emits JavaScript to `dist/`; tests exercise TypeScript source using Node's built-in test runner. The compiler install needs registry access (or a populated npm cache); after setup build, tests and demo run offline. No runtime dependencies or credentials are required.

All tracked `tests/*.test.mjs` suites run with `npm test`; CI runs the coverage-enabled tests for the same suite set. Add new test files under `tests/` to have them run locally and in CI.
