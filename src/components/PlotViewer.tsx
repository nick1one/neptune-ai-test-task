import { useState, useMemo, JSX, FC } from 'react';
import UplotReact from 'uplot-react';
import 'uplot/dist/uPlot.min.css';
import { PlotControls, StatsBlock } from './';
import { useFps } from '../hooks/useFps';
import { DEFAULT_INPUT, LABELS } from '../constants';
import type { DataPoint } from '../types';
import { usePlotData } from '../hooks/usePlotData';

const NoDataMessage: FC = () => {
  return (
    <div className="text-center text-gray-500 py-8 min-w-[800px]">
      {LABELS.NO_DATASET_MESSAGE}
    </div>
  );
};

const PlotViewer = (): JSX.Element => {
  // State declarations
  const [data, setData] = useState<DataPoint[]>([]);
  const [windowSize, setWindowSize] = useState<number>(
    DEFAULT_INPUT.WINDOW_SIZE,
  );
  const [startIndex, setStartIndex] = useState<number>(
    DEFAULT_INPUT.START_INDEX,
  );
  const [step, setStep] = useState<number>(DEFAULT_INPUT.STEP);
  const [interval, setIntervalTime] = useState<number>(DEFAULT_INPUT.INTERVAL);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const fps = useFps();

  // Use custom hook to prepare plot data and configuration
  const { plotData, stats, uPlotOptions } = usePlotData({
    data,
    startIndex,
    windowSize,
  });

  // Combine stats with fps for the stats block
  const statsBlockOptions = useMemo(() => ({ ...stats, fps }), [stats, fps]);

  const plotControlsProps = {
    data,
    setData,
    windowSize,
    setWindowSize,
    step,
    setStep,
    interval,
    setIntervalTime,
    isRunning,
    setIsRunning,
    startIndex,
    setStartIndex,
  };

  return (
    <div className="container mx-auto p-4">
      {/* Two-column layout for form inputs and stats */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <PlotControls {...plotControlsProps} />
        </div>
        <StatsBlock {...statsBlockOptions} />
      </div>
      {/* Graph section */}
      <div className="mt-4">
        {!data?.length ? (
          <NoDataMessage />
        ) : (
          <UplotReact options={uPlotOptions} data={plotData} />
        )}
      </div>
    </div>
  );
};

export default PlotViewer;
