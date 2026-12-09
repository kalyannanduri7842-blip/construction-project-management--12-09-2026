import { acceptRmcBatchDelivery } from '../../modules/construction-ops/rmc-transit-guard';

describe('acceptRmcBatchDelivery', () => {
  it('rejects over-aged or overheated concrete mixer loads', () => {
    expect(acceptRmcBatchDelivery(100, 29, false).accepted).toBe(false);
    expect(acceptRmcBatchDelivery(100, 29, true).accepted).toBe(true);
    expect(acceptRmcBatchDelivery(50, 34, true).accepted).toBe(false);
  });
});
