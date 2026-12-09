import { analyzeTaskFloat } from '../../modules/construction-ops/cpm-float-analyzer';

describe('analyzeTaskFloat', () => {
  it('marks zero-float tasks as critical path milestones', () => {
    expect(analyzeTaskFloat({ taskCode: 'SLAB-L4', earlyStartDay: 40, lateStartDay: 40 })).toEqual({
      totalFloatDays: 0,
      isCriticalPath: true,
    });
    expect(analyzeTaskFloat({ taskCode: 'PAINT-L1', earlyStartDay: 45, lateStartDay: 52 })).toEqual({
      totalFloatDays: 7,
      isCriticalPath: false,
    });
  });
});
