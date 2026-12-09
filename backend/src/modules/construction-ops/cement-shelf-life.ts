/**
 * Enforces 90-day cement bag shelf-life rule before structural concrete batching.
 */
export function evaluateCementBatchAge(daysSinceGrinding: number, labRetestPassed = false): 'APPROVED' | 'RETEST_REQUIRED' {
  if (daysSinceGrinding < 0) throw new Error('daysSinceGrinding cannot be negative');
  if (daysSinceGrinding <= 90 || labRetestPassed) return 'APPROVED';
  return 'RETEST_REQUIRED';
}
