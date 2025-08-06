export interface Stats {
  min: number;
  max: number;
  avg: number;
  variance: number;
}

export function calculateStats(values: number[]): Stats {
  if (values.length === 0) {
    return { min: 0, max: 0, avg: 0, variance: 0 };
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
  const variance =
    values.reduce((sum, val) => sum + (val - avg) ** 2, 0) / values.length;
  return { min, max, avg, variance };
}
