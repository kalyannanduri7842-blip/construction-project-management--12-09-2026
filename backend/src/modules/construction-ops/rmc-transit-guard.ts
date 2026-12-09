/**
 * Evaluates RMC transit mixer freshness (90m standard limit, 120m with retarder) and thermal limit (32C).
 */
export function acceptRmcBatchDelivery(
  transitMinutes: number,
  mixTempCelsius: number,
  hasRetarderAdmixture: boolean
): { accepted: boolean; rejectionReason?: string } {
  const maxTransit = hasRetarderAdmixture ? 120 : 90;
  if (transitMinutes > maxTransit) {
    return { accepted: false, rejectionReason: `Transit duration exceeded ${maxTransit}m workability limit` };
  }
  if (mixTempCelsius > 32) {
    return { accepted: false, rejectionReason: 'Fresh concrete temperature exceeded 32C ceiling' };
  }
  return { accepted: true };
}
