import { evaluateHandoverSnagGate } from '../../modules/construction-ops/snag-dlp-gate';

describe('evaluateHandoverSnagGate', () => {
  it('blocks handover when critical snags exist or minor closure < 95%', () => {
    expect(evaluateHandoverSnagGate({ openCriticalSnags: 1, totalMinorSnags: 40, closedMinorSnags: 40 }).clearedForHandover).toBe(false);
    expect(evaluateHandoverSnagGate({ openCriticalSnags: 0, totalMinorSnags: 40, closedMinorSnags: 38 }).clearedForHandover).toBe(true);
  });
});
