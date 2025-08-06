import { Fragment, FC, JSX } from 'react';

interface StatsBlockProps {
  min: number;
  max: number;
  avg: number;
  variance: number;
  fps: number;
}

const StatsBlock: FC<StatsBlockProps> = ({
  min,
  max,
  avg,
  variance,
  fps,
}): JSX.Element => {
  const stats = [
    { label: 'FPS', value: fps.toString() },
    { label: 'Min', value: min.toFixed(2) },
    { label: 'Max', value: max.toFixed(2) },
    { label: 'Avg', value: avg.toFixed(2) },
    { label: 'Variance', value: variance.toFixed(2) },
  ];

  return (
    <div className="flex-1 p-4 border rounded">
      <div className="grid grid-cols-2 gap-2">
        {stats.map(({ value, label }) => (
          <Fragment key={label}>
            <div className="text-right font-semibold">{label}:</div>
            <div className="text-left">{value}</div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default StatsBlock;
