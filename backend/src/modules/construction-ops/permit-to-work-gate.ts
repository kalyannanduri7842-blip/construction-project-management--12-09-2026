export interface PtwPrechecks {
  workType: 'WORK_AT_HEIGHT' | 'CONFINED_SPACE' | 'HOT_WORK';
  harnessVerified: boolean;
  gasTestOxygenPct: number;
  safetyOfficerSigned: boolean;
}

/**
 * Validates safety prerequisites before unlocking high-risk site Permit-to-Work (PTW).
 */
export function evaluatePermitToWork(checks: PtwPrechecks): { authorized: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!checks.safetyOfficerSigned) blockers.push('SAFETY_OFFICER_SIGNOFF');
  if (checks.workType === 'WORK_AT_HEIGHT' && !checks.harnessVerified) blockers.push('FULL_BODY_HARNESS');
  if (checks.workType === 'CONFINED_SPACE' && (checks.gasTestOxygenPct < 19.5 || checks.gasTestOxygenPct > 23.5)) {
    blockers.push('OXYGEN_ATMOSPHERE_UNSAFE');
  }
  return { authorized: blockers.length === 0, blockers };
}
