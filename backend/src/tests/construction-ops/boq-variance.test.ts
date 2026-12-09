import { evaluateBoqVariance } from '../../modules/construction-ops/boq-variance';

describe('evaluateBoqVariance', () => {
  it('flags BOQ items exceeding +10% tender quantity', () => {
    const res = evaluateBoqVariance(100, 115, 5000);
    expect(res.variancePct).toBe(15);
    expect(res.requiresRevisionApproval).toBe(true);
  });

  it('passes minor quantities within tolerance', () => {
    expect(evaluateBoqVariance(100, 108, 5000).requiresRevisionApproval).toBe(false);
  });
});
