import { computeEquipmentLeaseBill } from '../../modules/construction-ops/equipment-hire-billing';

describe('computeEquipmentLeaseBill', () => {
  it('adds overtime hours above 240h and credits breakdown downtime', () => {
    expect(computeEquipmentLeaseBill(240000, 260, 10, 240)).toBe(250000);
  });
});
