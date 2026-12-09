/**
 * Calculates daily skilled/helper crew muster payroll with 1.5x overtime beyond 8 shift hours.
 */
export function computeCrewShiftWage(headcount: number, dailyBaseWageInr: number, shiftHours: number): number {
  if (headcount <= 0 || dailyBaseWageInr <= 0 || shiftHours <= 0) throw new Error('Invalid muster inputs');
  const hourly = dailyBaseWageInr / 8;
  const otHours = Math.max(0, shiftHours - 8);
  const perWorker = dailyBaseWageInr + otHours * hourly * 1.5;
  return Math.round(headcount * perWorker);
}
