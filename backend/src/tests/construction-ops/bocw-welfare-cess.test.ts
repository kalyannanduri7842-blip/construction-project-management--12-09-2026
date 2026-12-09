import { calculateBocwCess } from '../../modules/construction-ops/bocw-welfare-cess';

describe('calculateBocwCess', () => {
  it('computes 1% statutory welfare cess cleanly', () => {
    expect(calculateBocwCess(2500000)).toBe(25000);
  });
});
