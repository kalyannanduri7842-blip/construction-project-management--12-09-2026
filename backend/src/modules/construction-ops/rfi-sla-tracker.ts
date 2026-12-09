/**
 * Checks whether an open consultant Request for Information has breached its response SLA.
 */
export function isRfiSlaBreached(ageDays: number, impactsCriticalPath: boolean): boolean {
  const slaLimitDays = impactsCriticalPath ? 3 : 7;
  return ageDays > slaLimitDays;
}
