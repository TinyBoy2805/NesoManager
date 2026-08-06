import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

interface ProgressPieProps {
  percent: number; // từ 0 → 100
  size?: number;   // chiều cao (mặc định 200)
  color: string,
  backgroundColor: string
}

const DailyGoalChart = ({
  percent,
  size = 200,
  color,
  backgroundColor
}: ProgressPieProps) =>
{
  const data = [
    { name: "Completed", value: percent },
    { name: "Remaining", value: 100 - percent },
  ];

  const COLORS = [color, backgroundColor]; // c2 + c3

  return (
    <div
      style={{
        width: "100%",
        height: size,
        position: "relative",
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="90%"
            startAngle={90}
            endAngle={-270} // chạy theo chiều kim đồng hồ
            dataKey="value"
            stroke="none"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "#858AE3",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1, letterSpacing: 2 }}>
          {percent}%
        </div>
        <div style={{ fontSize: 12,fontWeight: 600, color: "#BCE784", marginTop: 4, letterSpacing: 2 }}>
          {percent >= 100 ? "Completed" : "In progress"}
        </div>
      </div>
    </div>
  );
}

export default DailyGoalChart
