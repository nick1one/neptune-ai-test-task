import { Options } from 'uplot';

export const LABELS = {
  WINDOW_SIZE: 'Window Size:',
  LEFT_EDGE: 'Left Edge Index:',
  INTERVAL: 'Interval (ms):',
  TOGGLE_START: 'Start',
  TOGGLE_STOP: 'Stop',
  CHOOSE_FILE: 'Choose File',
  NO_FILE: 'No File Chosen',
  NO_DATASET_MESSAGE:
    'No dataset loaded. Please upload a CSV file to display the plot.',
} as const;

export const DEFAULT_INPUT = {
  WINDOW_SIZE: 1000,
  INTERVAL: 500,
  STEP: 10,
  START_INDEX: 0,
} as const;

export const MIN_VALUE = {
  WINDOW_SIZE: 10,
  INTERVAL: 16,
  STEP: 1,
  START_INDEX: 0,
} as const;

export const DEFAULT_UPLOT_CONFIG = {
  width: 800,
  height: 400,
  scales: {
    x: { time: false },
    y: { auto: true },
  },
  legend: { show: false },
  cursor: { show: false },
  axes: [
    {
      scale: 'x',
      side: 2,
      stroke: 'black',
      ticks: { stroke: 'black', width: 1, size: 5 },
      grid: { stroke: 'transparent' },
      border: { show: true, stroke: 'black', width: 1 },
    },
    {
      scale: 'y',
      side: 3,
      stroke: 'black',
      ticks: { stroke: 'black', width: 1, size: 5 },
      grid: { stroke: 'transparent' },
      border: { show: true, stroke: 'black', width: 1 },
    },
  ],
  series: [
    { label: 'X' }, // index 0: x-values
    { label: 'Min', stroke: 'none' },
    { label: 'Max', stroke: 'none' },
    { label: 'Avg', stroke: 'purple', width: 2 }, // main line is purple now
  ],
  bands: [
    // Fill between "Min" (index 1) and "Max" (index 2)
    {
      series: [1, 2],
      fill: 'rgba(128, 0, 128, 0.1)', // translucent purple
    },
  ],
} as Options;
