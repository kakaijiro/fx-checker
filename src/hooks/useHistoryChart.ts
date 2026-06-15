import { useState, useEffect } from "react"
import type { ChartDataPoint, TimePeriod } from "@/types"

interface UseHistoryChartResult {
  data: ChartDataPoint[]
  loading: boolean
  error: string | null
}

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api"

function toDateStr(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function prevWeekday(d: Date): Date {
  const result = new Date(d)
  while (result.getDay() === 0 || result.getDay() === 6) {
    result.setDate(result.getDate() - 1)
  }
  return result
}

function getSampleDates(period: TimePeriod): string[] {
  const today = prevWeekday(new Date())
  const dates: string[] = []

  const configs: Record<TimePeriod, { count: number; stepDays: number }> = {
    "1D": { count: 1,  stepDays: 1  },
    "1W": { count: 7,  stepDays: 1  },
    "1M": { count: 20, stepDays: 2  },
    "3M": { count: 12, stepDays: 8  },
    "1Y": { count: 12, stepDays: 31 },
    "5Y": { count: 20, stepDays: 93 },
  }

  const { count, stepDays } = configs[period]
  const totalDays = (count - 1) * stepDays

  for (let i = totalDays; i >= 0; i -= stepDays) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    dates.push(toDateStr(prevWeekday(d)))
  }

  return [...new Set(dates)]
}

async function fetchRateForDate(
  from: string,
  to: string,
  date: string,
): Promise<ChartDataPoint> {
  const tag = date === "latest" ? "latest" : date
  const fromLower = from.toLowerCase()
  const toLower = to.toLowerCase()
  const res = await fetch(`${BASE_URL}@${tag}/v1/currencies/${fromLower}.json`)
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${date}`)
  const json = (await res.json()) as { date: string } & Record<string, Record<string, number>>
  const rate = json[fromLower]?.[toLower]
  if (rate == null) throw new Error(`Rate not found for ${from}/${to} on ${date}`)
  return { date: json.date, rate }
}

export function useHistoryChart(
  from: string,
  to: string,
  period: TimePeriod,
): UseHistoryChartResult {
  const [data, setData] = useState<ChartDataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!from || !to || from === to) return

    let cancelled = false
    setLoading(true)
    setError(null)
    setData([])

    const dates = getSampleDates(period)

    Promise.allSettled(dates.map((date) => fetchRateForDate(from, to, date)))
      .then((results) => {
        if (cancelled) return
        const points: ChartDataPoint[] = results
          .filter((r): r is PromiseFulfilledResult<ChartDataPoint> => r.status === "fulfilled")
          .map((r) => r.value)
          .sort((a, b) => a.date.localeCompare(b.date))

        if (points.length === 0) {
          const failed = results.find((r) => r.status === "rejected")
          const msg = failed ? (failed as PromiseRejectedResult).reason?.message : "No data"
          console.error(`[useHistoryChart] All fetches failed for ${from}→${to}:`, msg)
          setError(msg ?? "No data")
        } else {
          setData(points)
        }
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [from, to, period])

  return { data, loading, error }
}
