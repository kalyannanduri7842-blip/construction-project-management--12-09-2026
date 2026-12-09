export interface CubeAcceptanceResult {
  passed: boolean;
  averageMpa: number;
  minCubeMpa: number;
  failureReason?: string;
}

/**
 * Evaluates 3-cube sample compressive strength (28-day IS 456 check: avg >= fck + 3 MPa, min >= fck - 3 MPa).
 */
export function evaluateConcreteCubes(targetGradeFck: number, cubeMpas: number[]): CubeAcceptanceResult {
  if (cubeMpas.length !== 3 || targetGradeFck < 15) {
    throw new Error('Requires 3 cube readings and concrete grade >= M15');
  }
  const averageMpa = Number((cubeMpas.reduce((a, b) => a + b, 0) / 3).toFixed(2));
  const minCubeMpa = Math.min(...cubeMpas);
  if (averageMpa < targetGradeFck + 3) {
    return { passed: false, averageMpa, minCubeMpa, failureReason: 'Sample mean below fck + 3 MPa threshold' };
  }
  if (minCubeMpa < targetGradeFck - 3) {
    return { passed: false, averageMpa, minCubeMpa, failureReason: 'Individual cube below fck - 3 MPa minimum' };
  }
  return { passed: true, averageMpa, minCubeMpa };
}
