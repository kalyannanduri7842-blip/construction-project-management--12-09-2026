import { evaluatePermitToWork } from '../../modules/construction-ops/permit-to-work-gate';

describe('evaluatePermitToWork', () => {
  it('blocks confined space work when oxygen levels fall outside [19.5%, 23.5%]', () => {
    const res = evaluatePermitToWork({
      workType: 'CONFINED_SPACE',
      harnessVerified: true,
      gasTestOxygenPct: 18.2,
      safetyOfficerSigned: true,
    });
    expect(res.authorized).toBe(false);
    expect(res.blockers).toEqual(['OXYGEN_ATMOSPHERE_UNSAFE']);
  });
});
