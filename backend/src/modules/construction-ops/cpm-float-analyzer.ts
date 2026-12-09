export interface ScheduleNode {
  taskCode: string;
  earlyStartDay: number;
  lateStartDay: number;
}

/**
 * Computes CPM total float days and identifies zero-slack critical path tasks.
 */
export function analyzeTaskFloat(node: ScheduleNode): { totalFloatDays: number; isCriticalPath: boolean } {
  const totalFloatDays = node.lateStartDay - node.earlyStartDay;
  return { totalFloatDays, isCriticalPath: totalFloatDays <= 0 };
}
