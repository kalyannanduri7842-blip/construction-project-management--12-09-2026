export interface RaBillCertificate {
  grossWorkDone: number;
  retentionDeducted: number;
  mobilizationRecovered: number;
  gst18Tax: number;
  netCertifiedPayable: number;
}

/**
 * Computes Running Account (RA) certificate net payout after 5% retention and capped mobilization advance recovery.
 */
export function certifyRaBill(
  grossWorkDone: number,
  outstandingMobAdvance: number,
  mobRecoveryPct = 10
): RaBillCertificate {
  if (grossWorkDone <= 0 || outstandingMobAdvance < 0) throw new Error('Invalid RA billing input');
  const retentionDeducted = Number((grossWorkDone * 0.05).toFixed(2));
  const mobilizationRecovered = Number(
    Math.min(outstandingMobAdvance, grossWorkDone * (mobRecoveryPct / 100)).toFixed(2)
  );
  const gst18Tax = Number((grossWorkDone * 0.18).toFixed(2));
  const netCertifiedPayable = Number((grossWorkDone + gst18Tax - retentionDeducted - mobilizationRecovered).toFixed(2));
  return { grossWorkDone, retentionDeducted, mobilizationRecovered, gst18Tax, netCertifiedPayable };
}
