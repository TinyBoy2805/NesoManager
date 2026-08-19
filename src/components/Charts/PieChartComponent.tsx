import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts"
import { formatCurrency2 } from "../../utils/formatCurrency";


const COLORS = ["#858AE3", "#BCE784", "#2DE1C2"];

type PieData = { name: string; value: number }

const PieChartComponent = (props: { data: PieData[] })=>
{
    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={props.data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}          // tạo hiệu ứng donut
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="#1a1a1a"          // c1
                    strokeWidth={2}
                    // cornerRadius={50}
                >
                {props.data.map((_: PieData, index: number) => (
                    <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                    />
                ))}
                </Pie>

                <Tooltip
                    contentStyle={{
                        backgroundColor: "#1a1a1a",     // c6
                        borderRadius: "8px",
                        border: "1px solid #BCE784",    // c3
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                        color: "#BCE784",               // c7
                    }}
                    formatter={(value) => [`${formatCurrency2(Number(value))} Neso`, "Value"]}
                />

                <Legend
                    layout="vertical"
                    verticalAlign="middle"
                    align="right"
                    iconType="circle"
                    wrapperStyle={{
                    color: "#fafafa",
                    fontSize: 13,
                    paddingLeft: 20,
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    )
}

export default PieChartComponent
