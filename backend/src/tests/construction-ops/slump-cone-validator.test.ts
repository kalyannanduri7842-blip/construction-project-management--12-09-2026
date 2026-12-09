import { checkConcreteSlump } from '../../modules/construction-ops/slump-cone-validator';

describe('checkConcreteSlump', () => {
  it('rejects stiff or segregated mixes outside +/- 25mm band', () => {
    expect(checkConcreteSlump(120, 140)).toBe(true);
    expect(checkConcreteSlump(120, 155)).toBe(false);
  });
});
