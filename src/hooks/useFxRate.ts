import { useState, useEffect } from "react"
import type { FxRate } from "@/types"

interface UseFxRateResult {
  data: FxRate | null
  loading: boolean
  error: string | null
}

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

export function useFxRate(from: string, to: string): UseFxRateResult {
  const [data, setData] = useState<FxRate | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!from || !to || from === to) return

    let cancelled = false
    setLoading(true)
    setError(null)

    const fromLower = from.toLowerCase()
    const toLower = to.toLowerCase()

    fetch(`${BASE_URL}/${fromLower}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<{ date: string } & Record<string, Record<string, number>>>
      })
      .then((json) => {
        if (cancelled) return
        const rate = json[fromLower]?.[toLower]
        if (rate == null) throw new Error(`Rate not found for ${from}/${to}`)
        setData({ from, to, rate, date: json.date })
        setLoading(false)
      })
      .catch((err: Error) => {
        if (cancelled) return
        console.error(`[useFxRate] Failed to fetch ${from}→${to}:`, err)
        setError(err.message)
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [from, to])

  return { data, loading, error }
}
