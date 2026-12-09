import { isRfiSlaBreached } from '../../modules/construction-ops/rfi-sla-tracker';

describe('isRfiSlaBreached', () => {
  it('applies stricter 3-day SLA on critical-path structural RFIs', () => {
    expect(isRfiSlaBreached(4, true)).toBe(true);
    expect(isRfiSlaBreached(4, false)).toBe(false);
  });
});
