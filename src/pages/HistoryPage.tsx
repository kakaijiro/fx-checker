import { useState } from "react"
import StatsBar from "@/components/StatsBar"
import TimePeriodSelector from "@/components/TimePeriodSelector"
import FxChart from "@/components/FxChart"
import { useHistoryChart } from "@/hooks/useHistoryChart"
import type { TimePeriod } from "@/types"

interface HistoryPageProps {
  from: string
  to: string
}

export default function HistoryPage({ from, to }: HistoryPageProps) {
  const [period, setPeriod] = useState<TimePeriod>("1M")
  const { data, loading } = useHistoryChart(from, to, period)

  const firstRate = data[0]?.rate ?? null
  const lastRate = data[data.length - 1]?.rate ?? null
  const change = firstRate !== null && lastRate !== null ? lastRate - firstRate : null
  const changePercent =
    firstRate !== null && change !== null && firstRate !== 0
      ? (change / firstRate) * 100
      : null

  return (
    <div className="flex flex-col gap-4 md:gap-5 w-full">
      {/* Stats + time period: stacked on mobile, side-by-side on desktop */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
        <StatsBar
          open={firstRate}
          last={lastRate}
          change={change}
          changePercent={changePercent}
        />
        <TimePeriodSelector value={period} onChange={setPeriod} />
      </div>
      <FxChart data={data} from={from} to={to} loading={loading} />
    </div>
  )
}
