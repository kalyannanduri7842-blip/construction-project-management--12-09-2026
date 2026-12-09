export interface SnagSummary {
  openCriticalSnags: number;
  totalMinorSnags: number;
  closedMinorSnags: number;
}

/**
 * Guards handover signoff: requires 0 open critical snags and >= 95% minor snag closure.
 */
export function evaluateHandoverSnagGate(snags: SnagSummary): { clearedForHandover: boolean; minorClosurePct: number } {
  const minorClosurePct =
    snags.totalMinorSnags === 0 ? 100 : Number(((snags.closedMinorSnags / snags.totalMinorSnags) * 100).toFixed(1));
  return {
    clearedForHandover: snags.openCriticalSnags === 0 && minorClosurePct >= 95,
    minorClosurePct,
  };
}
