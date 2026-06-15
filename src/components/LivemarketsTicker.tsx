import { useEffect, useState } from "react"

interface TickerRate {
  pair: string
  rate: number
  changePercent: number
}

const PAIRS = [
  { from: "eur", to: "usd" },
  { from: "usd", to: "jpy" },
  { from: "gbp", to: "usd" },
  { from: "usd", to: "chf" },
  { from: "eur", to: "gbp" },
  { from: "aud", to: "usd" },
  { from: "usd", to: "cad" },
]

const FALLBACK: TickerRate[] = [
  { pair: "EUR/USD", rate: 1.1723, changePercent: -0.14 },
  { pair: "USD/JPY", rate: 157.91, changePercent: 0.04 },
  { pair: "GBP/USD", rate: 1.3575, changePercent: -0.22 },
  { pair: "USD/CHF", rate: 0.9098, changePercent: 0.13 },
  { pair: "EUR/GBP", rate: 0.8633, changePercent: 0.11 },
  { pair: "AUD/USD", rate: 0.7208, changePercent: 0.08 },
  { pair: "USD/CAD", rate: 1.3815, changePercent: 0.04 },
]

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

export default function LivemarketsTicker() {
  const [rates, setRates] = useState<TickerRate[]>(FALLBACK)

  useEffect(() => {
    const uniqueBases = [...new Set(PAIRS.map((p) => p.from))]

    Promise.allSettled(
      uniqueBases.map((base) =>
        fetch(`${BASE_URL}/${base}.json`)
          .then((r) => r.json() as Promise<Record<string, Record<string, number>>>)
          .then((json) => ({ base, json })),
      ),
    ).then((results) => {
      const rateMap = new Map<string, Record<string, number>>()
      for (const r of results) {
        if (r.status === "fulfilled") {
          rateMap.set(r.value.base, r.value.json[r.value.base] ?? {})
        }
      }

      const live: TickerRate[] = PAIRS.map(({ from, to }) => {
        const rates = rateMap.get(from)
        const rate = rates?.[to]
        const fb = FALLBACK.find((f) => f.pair === `${from.toUpperCase()}/${to.toUpperCase()}`)
        return {
          pair: `${from.toUpperCase()}/${to.toUpperCase()}`,
          rate: rate ?? fb?.rate ?? 0,
          changePercent: fb?.changePercent ?? 0,
        }
      })

      setRates(live)
    })
  }, [])

  return (
    <div className="relative bg-neutral-700 flex items-stretch overflow-hidden w-full shrink-0">
      <div className="absolute left-0 top-0 bottom-0 z-10 bg-lime-500 flex items-center gap-2 px-4 py-3 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
        <span className="text-preset-5-medium text-neutral-900">LIVE MARKETS</span>
      </div>
      <div className="overflow-x-hidden flex items-stretch ml-[148px] border-l border-neutral-500">
        {rates.map((r) => (
          <div
            key={r.pair}
            className="flex items-center gap-[10px] px-4 md:px-5 py-3 border-r border-neutral-500 whitespace-nowrap shrink-0"
          >
            <span className="text-preset-5 text-neutral-200">{r.pair}</span>
            <span className="text-preset-5-medium text-neutral-50">
              {r.rate.toFixed(r.rate >= 10 ? 2 : 4)}
            </span>
            <span
              className={
                r.changePercent >= 0
                  ? "text-preset-5 text-fx-green"
                  : "text-preset-5 text-fx-red"
              }
            >
              {r.changePercent >= 0 ? "▲" : "▼"}{" "}
              {r.changePercent >= 0 ? "+" : ""}
              {r.changePercent.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
