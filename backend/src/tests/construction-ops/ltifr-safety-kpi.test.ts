import { computeSiteLtifr } from '../../modules/construction-ops/ltifr-safety-kpi';

describe('computeSiteLtifr', () => {
  it('calculates zero-injury clean score and flags elevated LTIFR breaches', () => {
    expect(computeSiteLtifr(0, 500000)).toEqual({ ltifr: 0, auditAlert: false });
    expect(computeSiteLtifr(2, 500000)).toEqual({ ltifr: 4, auditAlert: true });
  });
});
