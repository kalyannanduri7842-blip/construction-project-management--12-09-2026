import { evaluateConcreteCubes } from '../../modules/construction-ops/concrete-cube-strength';

describe('evaluateConcreteCubes', () => {
  it('passes valid M30 concrete cubes and fails low individual cube outliers', () => {
    expect(evaluateConcreteCubes(30, [34, 35, 33]).passed).toBe(true);
    expect(evaluateConcreteCubes(30, [38, 38, 25]).passed).toBe(false);
  });
});
