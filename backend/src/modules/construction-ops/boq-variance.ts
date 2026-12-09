export interface BoqVarianceReport {
  sanctionedAmount: number;
  executedAmount: number;
  variancePct: number;
  requiresRevisionApproval: boolean;
}

/**
 * Evaluates BOQ line-item executed quantity overrun against sanctioned tender baseline (10% alert tolerance).
 */
export function evaluateBoqVariance(
  sanctionedQty: number,
  executedQty: number,
  unitRateInr: number
): BoqVarianceReport {
  if (sanctionedQty <= 0 || executedQty < 0 || unitRateInr <= 0) {
    throw new Error('Invalid BOQ quantity or unit rate');
  }
  const sanctionedAmount = Number((sanctionedQty * unitRateInr).toFixed(2));
  const executedAmount = Number((executedQty * unitRateInr).toFixed(2));
  const variancePct = Number((((executedQty - sanctionedQty) / sanctionedQty) * 100).toFixed(2));
  return {
    sanctionedAmount,
    executedAmount,
    variancePct,
    requiresRevisionApproval: variancePct > 10,
  };
}
