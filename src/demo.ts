import { uncovered } from './coverage.ts';

const gaps = uncovered({ start: 480, end: 720 }, [{ start: 480, end: 540 }, { start: 570, end: 720 }]);
console.log(JSON.stringify(gaps));
