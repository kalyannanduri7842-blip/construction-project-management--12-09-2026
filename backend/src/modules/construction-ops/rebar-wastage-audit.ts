/**
 * Audits actual issued TMT steel tonnage vs BBS theoretical tonnage against 3% scrap limit.
 */
export function auditRebarScrap(
  bbsTheoreticalTons: number,
  actualIssuedTons: number,
  maxWastagePct = 3.0
): { scrapPct: number; excessRecoveryTons: number; withinLimit: boolean } {
  if (bbsTheoreticalTons <= 0 || actualIssuedTons < 0) throw new Error('Invalid rebar tonnage');
  const scrapPct = Number((((actualIssuedTons - bbsTheoreticalTons) / bbsTheoreticalTons) * 100).toFixed(2));
  const allowedMaxTons = bbsTheoreticalTons * (1 + maxWastagePct / 100);
  const excessRecoveryTons = Number(Math.max(0, actualIssuedTons - allowedMaxTons).toFixed(3));
  return { scrapPct, excessRecoveryTons, withinLimit: excessRecoveryTons === 0 };
}
