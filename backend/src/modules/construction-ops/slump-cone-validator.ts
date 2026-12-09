/**
 * Checks RMC slump cone measurement against +/- 25 mm tolerance for pumped vs manual concrete placement.
 */
export function checkConcreteSlump(targetSlumpMm: number, measuredSlumpMm: number, toleranceMm = 25): boolean {
  if (targetSlumpMm <= 0 || measuredSlumpMm < 0) throw new Error('Invalid slump measurements');
  return Math.abs(measuredSlumpMm - targetSlumpMm) <= toleranceMm;
}
