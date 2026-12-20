export type Role = 'commander' | 'medic' | 'operator' | 'technician';
export interface Shift { start: number; end: number }
export interface Employee { id: string; name: string; roles: readonly Role[]; availability: readonly Shift[]; maxDailyMinutes: number }
export interface Assignment { employeeId: string; role: Role; start: number; end: number }
export interface RosterIssue { type: 'unknown-employee' | 'unqualified' | 'unavailable' | 'overlap' | 'daily-limit'; employeeId: string; assignment?: Assignment }
export interface CoverageGap extends Shift { role: Role }

function validateRange({start, end}: Shift): void {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > 1440 || start >= end) {
    throw new RangeError('Expected a nonempty minute range within one day');
  }
}
const roles: readonly Role[] = ['commander', 'medic', 'operator', 'technician'];
function validateRole(role: Role): void {
  if (!roles.includes(role)) throw new TypeError(`Unknown role: ${role}`);
}

/** Return uncovered half-open minute intervals within one day. */
export function uncovered(window: Shift, shifts: readonly Shift[]): Shift[] {
  validateRange(window);
  shifts.forEach(validateRange);
  const gaps: Shift[] = [];
  let cursor = window.start;
  for (const shift of [...shifts].sort((a, b) => a.start - b.start)) {
    if (shift.end <= cursor) continue;
    if (shift.start >= window.end) break;
    if (shift.start > cursor) gaps.push({start: cursor, end: Math.min(shift.start, window.end)});
    cursor = Math.max(cursor, shift.end);
  }
  if (cursor < window.end) gaps.push({start: cursor, end: window.end});
  return gaps;
}

/** Validate staff and assignments. All intervals use minutes from midnight and [start,end) semantics. */
export function validateRoster(employees: readonly Employee[], assignments: readonly Assignment[]): RosterIssue[] {
  const byId = new Map<string, Employee>();
  for (const employee of employees) {
    if (!employee.id.trim() || !employee.name.trim() || byId.has(employee.id)) throw new TypeError('Employee IDs and names must be nonempty; IDs must be unique');
    if (!Number.isInteger(employee.maxDailyMinutes) || employee.maxDailyMinutes < 1 || employee.maxDailyMinutes > 1440) throw new RangeError(`Invalid daily limit for ${employee.id}`);
    if (!employee.roles.length || new Set(employee.roles).size !== employee.roles.length) throw new TypeError(`Invalid roles for ${employee.id}`);
    employee.roles.forEach(validateRole);
    employee.availability.forEach(validateRange);
    byId.set(employee.id, employee);
  }
  const issues: RosterIssue[] = [];
  const assignedByEmployee = new Map<string, Assignment[]>();
  for (const assignment of assignments) {
    validateRange(assignment);
    validateRole(assignment.role);
    const employee = byId.get(assignment.employeeId);
    if (!employee) { issues.push({type:'unknown-employee', employeeId:assignment.employeeId, assignment}); continue; }
    if (!employee.roles.includes(assignment.role)) issues.push({type:'unqualified', employeeId:employee.id, assignment});
    if (uncovered(assignment, employee.availability).length) issues.push({type:'unavailable', employeeId:employee.id, assignment});
    const list = assignedByEmployee.get(employee.id) ?? [];
    if (list.some(other => assignment.start < other.end && other.start < assignment.end)) issues.push({type:'overlap', employeeId:employee.id, assignment});
    list.push(assignment);
    assignedByEmployee.set(employee.id, list);
  }
  for (const [employeeId, shifts] of assignedByEmployee) {
    const total = shifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
    if (total > byId.get(employeeId)!.maxDailyMinutes) issues.push({type:'daily-limit', employeeId});
  }
  return issues;
}

/** Return gaps separately for each required role. */
export function roleCoverageGaps(window: Shift, requiredRoles: readonly Role[], assignments: readonly Assignment[]): CoverageGap[] {
  validateRange(window);
  const result: CoverageGap[] = [];
  for (const role of requiredRoles) {
    validateRole(role);
    for (const gap of uncovered(window, assignments.filter(item => item.role === role))) result.push({...gap, role});
  }
  return result;
}
