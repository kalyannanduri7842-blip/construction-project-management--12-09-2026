/**
 * Computes Lost Time Injury Frequency Rate per 1,000,000 exposure man-hours.
 */
export function computeSiteLtifr(lostTimeInjuries: number, totalManHoursWorked: number): { ltifr: number; auditAlert: boolean } {
  if (lostTimeInjuries < 0 || totalManHoursWorked <= 0) throw new Error('Invalid safety hours inputs');
  const ltifr = Number(((lostTimeInjuries * 1_000_000) / totalManHoursWorked).toFixed(2));
  return { ltifr, auditAlert: ltifr > 1.5 };
}
