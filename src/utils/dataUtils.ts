import type { DataPoint } from '../types';

export interface DownsampledPoint {
  x: number;
  yMin: number;
  yMax: number;
  yAvg: number; // or median, or any representative
}

export function downsampleDataWithMinMax(
  data: DataPoint[],
  targetSize: number,
): DownsampledPoint[] {
  if (data.length <= targetSize) {
    // If no downsampling needed, just wrap each point with min=max=y
    return data.map(([x, y]) => ({
      x,
      yMin: y,
      yMax: y,
      yAvg: y,
    }));
  }

  const bucketSize = Math.floor(data.length / targetSize);
  const result: DownsampledPoint[] = [];

  for (let i = 0; i < data.length; i += bucketSize) {
    const slice = data.slice(i, i + bucketSize);
    const xs = slice.map((pt) => pt[0]);
    const ys = slice.map((pt) => pt[1]);

    const xVal = xs[0]; // or average of xs if you prefer
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    const yAvg = ys.reduce((sum, val) => sum + val, 0) / ys.length;

    result.push({
      x: xVal,
      yMin,
      yMax,
      yAvg,
    });
  }
  return result;
}

// Helper: Convert a number array to a Float64Array.
export function toFloat64Array(arr: number[]): Float64Array {
  return Float64Array.from(arr);
}
