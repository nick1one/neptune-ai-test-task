import { useMemo } from 'react';
import type { DataPoint } from '../types';
import type { DownsampledPoint } from '../utils/dataUtils';
import { downsampleDataWithMinMax, toFloat64Array } from '../utils/dataUtils';
import type { Stats } from '../utils/statUtils';
import { calculateStats } from '../utils/statUtils';
import { DEFAULT_UPLOT_CONFIG } from '../constants';
import type { AlignedData, Options } from 'uplot';

interface UsePlotDataParams {
  data: DataPoint[];
  startIndex: number;
  windowSize: number;
}

interface UsePlotDataResult {
  plotData: AlignedData;
  stats: Stats;
  uPlotOptions: Options;
}

export function usePlotData({
  data,
  startIndex,
  windowSize,
}: UsePlotDataParams): UsePlotDataResult {
  // Slice the data to the current window.
  const currentData: DataPoint[] = useMemo(() => {
    return data.slice(startIndex, startIndex + windowSize);
  }, [data, startIndex, windowSize]);

  // Downsample with min/max.
  const downsampled: DownsampledPoint[] = useMemo(() => {
    return downsampleDataWithMinMax(currentData, Math.min(10000, windowSize));
  }, [currentData, windowSize]);

  // Build arrays for uPlot.
  const xVals: number[] = useMemo(
    () => downsampled.map((pt) => pt.x),
    [downsampled],
  );
  const yMinVals: number[] = useMemo(
    () => downsampled.map((pt) => pt.yMin),
    [downsampled],
  );
  const yMaxVals: number[] = useMemo(
    () => downsampled.map((pt) => pt.yMax),
    [downsampled],
  );
  const yAvgVals: number[] = useMemo(
    () => downsampled.map((pt) => pt.yAvg),
    [downsampled],
  );

  // Convert arrays to typed arrays for better performance with huge datasets.
  const xValsTyped = useMemo(() => toFloat64Array(xVals), [xVals]);
  const yMinValsTyped = useMemo(() => toFloat64Array(yMinVals), [yMinVals]);
  const yMaxValsTyped = useMemo(() => toFloat64Array(yMaxVals), [yMaxVals]);
  const yAvgValsTyped = useMemo(() => toFloat64Array(yAvgVals), [yAvgVals]);

  // Package the data as AlignedData.
  const plotData: AlignedData = useMemo(
    () => [xValsTyped, yMinValsTyped, yMaxValsTyped, yAvgValsTyped],
    [xValsTyped, yMinValsTyped, yMaxValsTyped, yAvgValsTyped],
  );

  // Calculate statistics from yAvgVals.
  const stats = useMemo(() => calculateStats(yAvgVals), [yAvgVals]);

  // Use the default uPlot options.
  const uPlotOptions = useMemo<Options>(() => DEFAULT_UPLOT_CONFIG, []);

  return {
    plotData,
    stats,
    uPlotOptions,
  };
}
