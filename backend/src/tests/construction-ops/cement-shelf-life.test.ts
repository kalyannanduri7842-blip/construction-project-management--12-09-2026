import { evaluateCementBatchAge } from '../../modules/construction-ops/cement-shelf-life';

describe('evaluateCementBatchAge', () => {
  it('requires lab retest past 90 days from manufacturing week', () => {
    expect(evaluateCementBatchAge(75)).toBe('APPROVED');
    expect(evaluateCementBatchAge(105, false)).toBe('RETEST_REQUIRED');
    expect(evaluateCementBatchAge(105, true)).toBe('APPROVED');
  });
});
