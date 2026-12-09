/**
 * Classifies site anemometer wind speeds into tower-crane operating states.
 */
export function evaluateCraneWindState(gustSpeedKmh: number): 'FULL_LIFT' | 'DERATED_LIGHT_LIFT' | 'LOCK_WEATHERVANE' {
  if (gustSpeedKmh < 0) throw new Error('Wind speed cannot be negative');
  if (gustSpeedKmh >= 55) return 'LOCK_WEATHERVANE';
  if (gustSpeedKmh >= 38) return 'DERATED_LIGHT_LIFT';
  return 'FULL_LIFT';
}
