import { settleSubcontractorBill } from '../../modules/construction-ops/subcontractor-tds-split';

describe('settleSubcontractorBill', () => {
  it('applies 1% vs 2% TDS under Section 194C before net bank payout', () => {
    expect(settleSubcontractorBill(100000, true).tdsDeductedInr).toBe(2000);
    expect(settleSubcontractorBill(100000, false).netBankTransferInr).toBe(117000);
  });
});
