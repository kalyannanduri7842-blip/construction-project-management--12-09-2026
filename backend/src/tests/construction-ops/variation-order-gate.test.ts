import { resolveVariationSignoffTier } from '../../modules/construction-ops/variation-order-gate';

describe('resolveVariationSignoffTier', () => {
  it('escalates signoff tiers cleanly across INR 2L and INR 10L bounds', () => {
    expect(resolveVariationSignoffTier(150000)).toBe('PROJECT_MANAGER');
    expect(resolveVariationSignoffTier(650000)).toBe('OPERATIONS_DIRECTOR');
    expect(resolveVariationSignoffTier(1500000)).toBe('CLIENT_BOARD');
  });
});
