import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import type { ChartDataPoint } from "@/types"

interface FxChartProps {
  data: ChartDataPoint[]
  from: string
  to: string
  loading: boolean
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export default function FxChart({ data, from, to, loading }: FxChartProps) {
  const lastPoint = data[data.length - 1]
  const lastRate = lastPoint?.rate ?? 0
  const lastDate = lastPoint ? formatDate(lastPoint.date) : ""

  return (
    <div className="bg-neutral-700 border border-neutral-600 rounded-[16px] p-4 md:p-5 flex flex-col gap-4 md:gap-5 w-full">
      {/* Chart header */}
      <div className="flex items-center justify-between">
        <span className="text-preset-3-medium text-neutral-50 tracking-[1px]">
          {from}/{to}
        </span>
        <span className="text-preset-5 text-neutral-50 opacity-70">
          {loading ? "—" : data.length > 0 ? `${lastRate.toFixed(4)} · ${lastDate.toUpperCase()}` : "—"}
        </span>
      </div>

      {loading ? (
        <div className="h-[180px] md:h-[272px] flex items-center justify-center">
          <span className="text-preset-5 text-neutral-200 animate-pulse">LOADING CHART...</span>
        </div>
      ) : data.length === 0 ? (
        <div className="h-[180px] md:h-[272px] flex flex-col items-center justify-center gap-2">
          <span className="text-preset-4 text-neutral-200">NO DATA AVAILABLE</span>
          <span className="text-preset-6 text-neutral-400">Check browser console for API errors</span>
        </div>
      ) : (
        <div className="h-[180px] md:h-[272px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="limeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#cef739" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#cef739" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="0"
                stroke="#202022"
                horizontal
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fill: "#9d9d9d", fontSize: 10, fontFamily: "JetBrains Mono" }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tickFormatter={(v: number) => v.toFixed(4)}
                tick={{ fill: "#9d9d9d", fontSize: 10, fontFamily: "JetBrains Mono" }}
                axisLine={false}
                tickLine={false}
                width={55}
                domain={["auto", "auto"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#171719",
                  border: "1px solid #2e2e2e",
                  borderRadius: "8px",
                  fontFamily: "JetBrains Mono",
                  fontSize: 12,
                  color: "#ffffff",
                }}
                labelFormatter={formatDate}
                formatter={(value: number) => [value.toFixed(4), `${from}/${to}`]}
              />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="#cef739"
                strokeWidth={1.5}
                fill="url(#limeGradient)"
                dot={false}
                activeDot={{ r: 4, fill: "#cef739", strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
