import { computeCrewShiftWage } from '../../modules/construction-ops/crew-overtime-cost';

describe('computeCrewShiftWage', () => {
  it('computes base shift payroll plus 1.5x overtime', () => {
    expect(computeCrewShiftWage(10, 800, 10)).toBe(11000);
  });
});
