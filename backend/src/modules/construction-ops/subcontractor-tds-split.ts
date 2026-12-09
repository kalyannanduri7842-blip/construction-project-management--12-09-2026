export interface SubcontractorPayout {
  baseValueInr: number;
  tdsRatePct: 1 | 2;
  tdsDeductedInr: number;
  gst18Inr: number;
  netBankTransferInr: number;
}

/**
 * Computes Section 194C TDS withholding (1% individual vs 2% company) and net vendor payout.
 */
export function settleSubcontractorBill(baseValueInr: number, isCorporateVendor: boolean): SubcontractorPayout {
  if (baseValueInr <= 0) throw new Error('baseValueInr must be positive');
  const tdsRatePct: 1 | 2 = isCorporateVendor ? 2 : 1;
  const tdsDeductedInr = Number(((baseValueInr * tdsRatePct) / 100).toFixed(2));
  const gst18Inr = Number((baseValueInr * 0.18).toFixed(2));
  const netBankTransferInr = Number((baseValueInr + gst18Inr - tdsDeductedInr).toFixed(2));
  return { baseValueInr, tdsRatePct, tdsDeductedInr, gst18Inr, netBankTransferInr };
}
