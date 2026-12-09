export interface EvmHealthReport {
  cpi: number;
  spi: number;
  estimateAtCompletion: number;
  projectHealth: 'ON_TRACK' | 'WATCH' | 'AT_RISK';
}

/**
 * Computes Earned Value KPIs (CPI, SPI, EAC) for civil package cost & schedule control.
 */
export function analyzeEarnedValue(
  budgetAtCompletion: number,
  plannedValue: number,
  earnedValue: number,
  actualCost: number
): EvmHealthReport {
  if (budgetAtCompletion <= 0 || plannedValue <= 0 || actualCost <= 0 || earnedValue < 0) {
    throw new Error('EVM inputs must be positive');
  }
  const cpi = Number((earnedValue / actualCost).toFixed(2));
  const spi = Number((earnedValue / plannedValue).toFixed(2));
  const estimateAtCompletion = Number((budgetAtCompletion / cpi).toFixed(2));
  const projectHealth: EvmHealthReport['projectHealth'] =
    cpi >= 0.95 && spi >= 0.95 ? 'ON_TRACK' : cpi >= 0.85 && spi >= 0.85 ? 'WATCH' : 'AT_RISK';
  return { cpi, spi, estimateAtCompletion, projectHealth };
}
