import { certifyRaBill } from '../../modules/construction-ops/ra-bill-settlement';

describe('certifyRaBill', () => {
  it('deducts 5% retention and recovers mobilization advance cleanly', () => {
    expect(certifyRaBill(100000, 15000, 10)).toEqual({
      grossWorkDone: 100000,
      retentionDeducted: 5000,
      mobilizationRecovered: 10000,
      gst18Tax: 18000,
      netCertifiedPayable: 103000,
    });
  });
});
