import { analyzeEarnedValue } from '../../modules/construction-ops/earned-value-kpi';

describe('analyzeEarnedValue', () => {
  it('computes CPI, SPI, and EAC projection', () => {
    const res = analyzeEarnedValue(1000000, 500000, 400000, 500000);
    expect(res.cpi).toBe(0.8);
    expect(res.spi).toBe(0.8);
    expect(res.estimateAtCompletion).toBe(1250000);
    expect(res.projectHealth).toBe('AT_RISK');
  });
});
