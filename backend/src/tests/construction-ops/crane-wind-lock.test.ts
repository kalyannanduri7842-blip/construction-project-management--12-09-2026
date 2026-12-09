import { evaluateCraneWindState } from '../../modules/construction-ops/crane-wind-lock';

describe('evaluateCraneWindState', () => {
  it('halts crane lifting operations above 55 km/h wind gusts', () => {
    expect(evaluateCraneWindState(25)).toBe('FULL_LIFT');
    expect(evaluateCraneWindState(42)).toBe('DERATED_LIGHT_LIFT');
    expect(evaluateCraneWindState(60)).toBe('LOCK_WEATHERVANE');
  });
});
