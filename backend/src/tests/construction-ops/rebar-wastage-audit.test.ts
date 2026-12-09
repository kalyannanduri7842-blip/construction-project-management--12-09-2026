import { auditRebarScrap } from '../../modules/construction-ops/rebar-wastage-audit';

describe('auditRebarScrap', () => {
  it('flags excess TMT steel consumption beyond 3% bar-bending scrap ceiling', () => {
    const res = auditRebarScrap(100, 105, 3);
    expect(res.withinLimit).toBe(false);
    expect(res.excessRecoveryTons).toBe(2);
  });
});
