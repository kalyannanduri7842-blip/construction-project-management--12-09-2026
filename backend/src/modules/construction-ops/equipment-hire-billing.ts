/**
 * Calculates heavy machinery monthly lease invoice with 240h floor, overtime billing, and breakdown credit.
 */
export function computeEquipmentLeaseBill(
  monthlyBaseRateInr: number,
  loggedWorkHours: number,
  breakdownDowntimeHours: number,
  guaranteedMonthlyHours = 240
): number {
  if (monthlyBaseRateInr <= 0 || loggedWorkHours < 0 || breakdownDowntimeHours < 0) {
    throw new Error('Invalid plant hours or rate');
  }
  const hourlyRate = monthlyBaseRateInr / guaranteedMonthlyHours;
  const overtimeHours = Math.max(0, loggedWorkHours - guaranteedMonthlyHours);
  const netPayable = monthlyBaseRateInr + overtimeHours * hourlyRate - breakdownDowntimeHours * hourlyRate;
  return Math.max(0, Math.round(netPayable));
}
