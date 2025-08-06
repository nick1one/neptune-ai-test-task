import { Dispatch, FC, SetStateAction } from 'react';
import { ToggleButton, UploadButton, LabeledInput } from './';
import { LABELS, MIN_VALUE } from '../constants.ts';
import { DataPoint } from '../types.ts';

interface PlotControlsProps {
  data: DataPoint[];
  setData: Dispatch<SetStateAction<DataPoint[]>>;
  windowSize: number;
  setWindowSize: Dispatch<SetStateAction<number>>;
  startIndex: number;
  setStartIndex: Dispatch<SetStateAction<number>>;
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  interval: number;
  setIntervalTime: Dispatch<SetStateAction<number>>;
  isRunning: boolean;
  setIsRunning: Dispatch<SetStateAction<boolean>>;
}

const PlotControls: FC<PlotControlsProps> = ({
  data,
  setData,
  windowSize,
  setWindowSize,
  startIndex,
  setStartIndex,
  step,
  setStep,
  interval,
  setIntervalTime,
  isRunning,
  setIsRunning,
}) => {
  const toggleButtonProps = {
    data,
    windowSize,
    step,
    interval,
    isRunning,
    setIsRunning,
    setStartIndex,
  };

  return (
    <div className="mb-4">
      <UploadButton onDataParsed={setData} />
      <LabeledInput
        label={LABELS.WINDOW_SIZE}
        value={windowSize}
        inputChangeHandler={setWindowSize}
        minValue={MIN_VALUE.WINDOW_SIZE}
      />
      <LabeledInput
        label={LABELS.LEFT_EDGE}
        value={startIndex}
        inputChangeHandler={setStartIndex}
        minValue={0}
      />
      <LabeledInput
        label="Step:"
        value={step}
        inputChangeHandler={setStep}
        minValue={MIN_VALUE.STEP}
      />
      <LabeledInput
        label={LABELS.INTERVAL}
        value={interval}
        inputChangeHandler={setIntervalTime}
        minValue={MIN_VALUE.INTERVAL}
      />
      <div className="flex gap-2">
        <ToggleButton {...toggleButtonProps} />
      </div>
    </div>
  );
};

export default PlotControls;
