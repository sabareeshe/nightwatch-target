# Nightwatch Target

A TypeScript shift planner with no runtime dependencies. `uncovered` finds gaps in a watch schedule, expressed as half-open intervals of whole minutes from midnight (0–1440). Its demo prints a gap between two shifts.

From this directory, with Node 24+ and npm installed, run:

```
npm ci --ignore-scripts
npm run build
npm test
npm start
```

The build emits JavaScript to `dist/`; the tests exercise the TypeScript source directly using Node's built-in test runner. Only the initial compiler install needs registry access (or a populated npm cache). After setup, the build, tests and demo run offline without credentials or a remote repository.

## Repair authorization

Only `src/` may be modified for repairs. Tests, build configuration, package scripts, documentation and Git metadata are not repair targets. Run the trusted tests and build after each repair.
