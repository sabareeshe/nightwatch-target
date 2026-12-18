# Nightwatch Target

A dependency-free TypeScript shift planner. `uncovered` finds gaps in a watch schedule, expressed as half-open intervals of whole minutes from midnight (0–1440). Its demo prints a gap between two shifts.

From this directory, with Node 24+ and TypeScript 5.7+ (`tsc`) on PATH, run:

```
npm run build
npm test
npm start
```

The build emits JavaScript to `dist/`; the tests exercise the TypeScript source directly using Node's built-in test runner. No install, network access, credentials, or remote repository is needed.

## Repair authorization

Only `src/` may be modified for repairs. Tests, build configuration, package scripts, documentation and Git metadata are not repair targets. Run the trusted tests and build after each repair.
