export type ApprovalAuthority = 'PROJECT_MANAGER' | 'OPERATIONS_DIRECTOR' | 'CLIENT_BOARD';

/**
 * Determines required signoff authority tier for project scope variation orders.
 */
export function resolveVariationSignoffTier(variationCostInr: number): ApprovalAuthority {
  if (variationCostInr < 0) throw new Error('variationCostInr cannot be negative');
  if (variationCostInr <= 200000) return 'PROJECT_MANAGER';
  if (variationCostInr <= 1000000) return 'OPERATIONS_DIRECTOR';
  return 'CLIENT_BOARD';
}
