import { useState } from 'react';
import {
  Pie,
  PieChart,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { name: 'Low', value: 100, fill: '#DE3E3E' },
  { name: 'Below Average', value: 100, fill: '#FFCC4D' },
  { name: 'Average', value: 100, fill: '#dbff4d' },
  { name: 'Above Average', value: 100, fill: '#9BEC00' },
  { name: 'High', value: 100, fill: '#00FF9C' },
];

const NEEDLE_COLOR = '#ffffff';
const NEEDLE_BASE_RADIUS = 4;

type NeedleProps = {
  value: number;
  maxValue: number;
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
};

const Needle = ({
  value,
  maxValue,
  cx,
  cy,
  innerRadius,
  outerRadius,
}: NeedleProps) => {
  const percent = Math.min(
    Math.max(value / maxValue, 0),
    1
  );

  const angle = 180 - percent * 180;

  const needleLength =
    innerRadius +
    (outerRadius - innerRadius) * 0.65;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={NEEDLE_BASE_RADIUS}
        fill={NEEDLE_COLOR}
      />

      <path
        d={`M${cx},${cy} L${cx + needleLength},${cy}`}
        stroke={NEEDLE_COLOR}
        strokeWidth={2}
        strokeLinecap="round"
        transform={`rotate(${-angle}, ${cx}, ${cy})`}
      />
    </g>
  );
};

type Props = {
  value?: number;
  maxValue?: number;
};

export default function PieChartWithNeedle({
  value = 150,
  maxValue = 330,
}: Props) {
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  const { width, height } = size;

  const chartSize = Math.min(width, height);

  const cx = width / 2;

  // Đẩy tâm xuống để tạo half gauge
  const cy = height * 0.9;

  const outerRadius = chartSize * 0.46;
  const innerRadius = outerRadius * 0.62;

  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
      onResize={(width, height) => {
        setSize({ width, height });
      }}
    >
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          startAngle={180}
          endAngle={0}
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          stroke="none"
          isAnimationActive
        />

        {width > 0 && height > 0 && (
          <Needle
            value={value}
            maxValue={maxValue}
            cx={cx}
            cy={cy}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
          />
        )}
      </PieChart>
    </ResponsiveContainer>
  );
}
