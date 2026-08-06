import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Cell,
} from "recharts";

const colors = [
    "#858AE3", // c4
    "#BCE784", // c2
    "#2DE1C2", // c9
];

export type incomeChartData = {
    data: {
        name: string,
        value: number
    }[]
}


const IncomeChart = (props: incomeChartData)=>
{
    return (
        <ResponsiveContainer width="100%" height={220}>
            <BarChart data={props.data}>
                <XAxis
                    dataKey="name"
                    tick={{ fill: "#b8bfd3", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                />

                <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: "#b8bfd3", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                />

                <Tooltip
                    formatter={(value)=>
                    {
                        if (value === undefined || value === null) return "";
                        return `${Number(value).toFixed(1)}%`;
                    }}
                    cursor={{ fill: "rgba(255,255,255,.05)" }}
                />

                <Bar
                    dataKey="value"
                    radius={[8, 8, 0, 0]}
                >
                    {props.data.map((_, index) => (
                        <Cell
                            key={index}
                            fill={colors[index]}
                        />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
export default IncomeChart
