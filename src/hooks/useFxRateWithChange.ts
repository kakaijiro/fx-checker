import { useState, useEffect } from "react"

interface FxRateWithChange {
  rate: number
  changePercent: number
}

interface Result {
  data: FxRateWithChange | null
  loading: boolean
  error: string | null
}

const BASE = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api"

function getPrevWeekday(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

async function fetchRate(from: string, to: string, tag: string): Promise<number> {
  const f = from.toLowerCase()
  const t = to.toLowerCase()
  const res = await fetch(`${BASE}@${tag}/v1/currencies/${f}.json`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = (await res.json()) as Record<string, Record<string, number>>
  const rate = json[f]?.[t]
  if (rate == null) throw new Error(`No rate for ${from}/${to}`)
  return rate
}

export function useFxRateWithChange(from: string, to: string): Result {
  const [data, setData] = useState<FxRateWithChange | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!from || !to || from === to) return

    let cancelled = false
    setLoading(true)
    setError(null)

    const prev = getPrevWeekday()

    Promise.all([
      fetchRate(from, to, "latest"),
      fetchRate(from, to, prev),
    ])
      .then(([current, previous]) => {
        if (cancelled) return
        const changePercent = previous !== 0 ? ((current - previous) / previous) * 100 : 0
        setData({ rate: current, changePercent })
        setLoading(false)
      })
      .catch((err: Error) => {
        if (cancelled) return
        setError(err.message)
        setLoading(false)
      })

    return () => { cancelled = true }
  }, [from, to])

  return { data, loading, error }
}
