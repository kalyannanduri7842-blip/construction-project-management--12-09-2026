/**
 * Evaluates cumulative S-curve expenditure variance percentage vs baseline milestone drawdown.
 */
export function computeScurveCashflowSlip(plannedCumulative: number, actualCumulative: number): { varianceInr: number; slippagePct: number } {
  if (plannedCumulative <= 0 || actualCumulative < 0) throw new Error('Invalid cumulative S-curve totals');
  const varianceInr = Number((actualCumulative - plannedCumulative).toFixed(2));
  const slippagePct = Number(((varianceInr / plannedCumulative) * 100).toFixed(2));
  return { varianceInr, slippagePct };
}
