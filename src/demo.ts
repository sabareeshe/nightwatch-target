import { roleCoverageGaps, validateRoster, type Assignment, type Employee, type Role } from './coverage.ts';

const employees: Employee[] = [
  { id:'watch-lead', name:'Avery Chen', roles:['commander','operator'], availability:[{start:480,end:960}], maxDailyMinutes:480 },
  { id:'field-medic', name:'Morgan Patel', roles:['medic'], availability:[{start:540,end:900}], maxDailyMinutes:360 },
  { id:'systems-tech', name:'Jordan Reyes', roles:['technician'], availability:[{start:480,end:900}], maxDailyMinutes:420 },
];
const assignments: Assignment[] = [
  {employeeId:'watch-lead', role:'commander', start:480, end:720},
  {employeeId:'watch-lead', role:'operator', start:720, end:960},
  {employeeId:'field-medic', role:'medic', start:540, end:780},
  {employeeId:'systems-tech', role:'technician', start:480, end:720},
];
const requiredRoles: Role[] = ['commander','medic','operator','technician'];
console.log(JSON.stringify({date:'2026-05-18', employees:employees.length, assignments:assignments.length, issues:validateRoster(employees, assignments), coverageGaps:roleCoverageGaps({start:480,end:960}, requiredRoles, assignments)}, null, 2));
