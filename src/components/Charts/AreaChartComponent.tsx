import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts"
import { formatCurrency2 } from "../../utils/formatCurrency";
import { formatDate1, formatDate2 } from "../../utils/formatDate";




export type AreaData = { day: string; profit: number }

const AreaChartComponent = (props: { data: AreaData[] })=>
{
    return (
            <ResponsiveContainer>
                <AreaChart
                    data={props.data}
                    margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                >
                    {/* Gradient theo màu c2 + c3 */}
                    <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#858AE3" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#858AE3" stopOpacity={0} />
                    </linearGradient>
                    </defs>

                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#858AE3"          // c4
                        vertical={true}
                        strokeOpacity={0.25}
                    />

                    <XAxis
                        dataKey="day"
                        tick={{ fill: "#fafafacd", fontSize: 12 }}   // c7
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value)=>`${formatDate2(value)}`}
                    />

                    <YAxis
                        tick={{ fill: "#fafafacd", fontSize: 12 }}   // c7
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => `$${formatCurrency2(value)}`}
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1a1a1a",             // c6
                            borderRadius: "8px",
                            border: "1px solid #BCE784",            // c3
                            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                            color: "#fafafa",                       // c7
                        }}
                        labelFormatter={(value)=>`${formatDate1(String(value))}`}
                        formatter={(value) => [`${formatCurrency2(Number(value))} neso`, "Profit"]}
                    />

                    <Area
                        type="linear"
                        dataKey="profit"
                        stroke="#858AE3"                          // c3
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#colorProfit)"
                        activeDot={{
                            r: 6,
                            stroke: "#BCE784",                      // c2
                            strokeWidth: 2,
                            fill: "#1a1a1a",                        // c1
                        }}
                    />
                </AreaChart>
            </ResponsiveContainer>
    )

}

export default AreaChartComponent
