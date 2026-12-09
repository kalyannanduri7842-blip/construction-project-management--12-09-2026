import { computeScurveCashflowSlip } from '../../modules/construction-ops/cashflow-scurve-variance';

describe('computeScurveCashflowSlip', () => {
  it('computes behind-schedule drawdown lag accurately', () => {
    expect(computeScurveCashflowSlip(5000000, 4250000)).toEqual({
      varianceInr: -750000,
      slippagePct: -15,
    });
  });
});
