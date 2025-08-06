import { FC, useRef, useEffect, Dispatch, SetStateAction } from 'react';
import { LABELS } from '../constants';
import type { DataPoint } from '../types';

interface ToggleButtonProps {
  data: DataPoint[];
  windowSize: number;
  step: number;
  interval: number;
  isRunning: boolean;
  setIsRunning: Dispatch<SetStateAction<boolean>>;
  setStartIndex: Dispatch<SetStateAction<number>>;
}

// PlayIcon component renders a simple triangle
const PlayIcon: FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon points="4,2 14,8 4,14" />
  </svg>
);

// PauseIcon component renders two vertical rectangles
const PauseIcon: FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="4" y="2" width="3" height="12" />
    <rect x="9" y="2" width="3" height="12" />
  </svg>
);

const ToggleButton: FC<ToggleButtonProps> = ({
  data,
  windowSize,
  step,
  interval,
  isRunning,
  setIsRunning,
  setStartIndex,
}) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanupInterval = (): void => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const updateStartIndex = (): void => {
    setStartIndex((prev: number): number => {
      const maxStart = Math.max(data.length - windowSize, 0);
      if (prev >= maxStart) {
        console.log('End of dataset reached. Scrolling stopped.');
        cleanupInterval();
        setIsRunning(false);
        return prev;
      }
      const newIndex = Math.min(prev + step, maxStart);
      console.log('Updating startIndex:', newIndex);
      return newIndex;
    });
  };

  const handleToggle = (): void => {
    if (isRunning) {
      setIsRunning(false);
      cleanupInterval();
      return;
    }
    // Reset to beginning when starting
    setStartIndex(0);
    setIsRunning(true);
    intervalRef.current = setInterval(updateStartIndex, interval);
  };

  // When step or interval changes while scrolling, reinitialize the timer.
  useEffect(() => {
    if (isRunning) {
      cleanupInterval();
      intervalRef.current = setInterval(updateStartIndex, interval);
    }
  }, [isRunning, step, interval]);

  // Cleanup on unmount
  useEffect(() => {
    return cleanupInterval;
  }, []);

  return (
    <button
      onClick={handleToggle}
      disabled={data.length === 0}
      className={`bg-blue-500 text-white px-4 py-2 rounded flex-1 flex items-center justify-center gap-2 ${
        data.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {isRunning ? (
        <>
          <PauseIcon />
          <span>{LABELS.TOGGLE_STOP}</span>
        </>
      ) : (
        <>
          <PlayIcon />
          <span>{LABELS.TOGGLE_START}</span>
        </>
      )}
    </button>
  );
};

export default ToggleButton;
