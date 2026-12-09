/**
 * Computes mandatory 1% BOCW construction workers welfare cess excluding land cost.
 */
export function calculateBocwCess(constructionContractValueInr: number): number {
  if (constructionContractValueInr < 0) throw new Error('Contract value cannot be negative');
  return Number((constructionContractValueInr * 0.01).toFixed(2));
}
