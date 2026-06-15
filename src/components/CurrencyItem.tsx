import { getFlagUrl } from "@/data/currencies"

interface CurrencyItemProps {
  from: string
  to: string
  rate: number
  change: number
  changePercent: number
  onClick?: () => void
}

export default function CurrencyItem({
  from,
  to,
  rate,
  change,
  changePercent,
  onClick,
}: CurrencyItemProps) {
  const isPositive = changePercent >= 0

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-4 rounded-[12px] bg-neutral-700 border border-neutral-600 hover:border-neutral-400 transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <img
          src={getFlagUrl(from === "EUR" ? "eu" : from.slice(0, 2).toLowerCase())}
          alt={from}
          className="w-5 h-4 object-cover rounded-[2px]"
        />
        <span className="text-preset-4 text-neutral-50">{from}/{to}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-preset-4 text-neutral-50">{rate.toFixed(4)}</span>
        <span className={`text-preset-5 ${isPositive ? "text-fx-green" : "text-fx-red"}`}>
          {isPositive ? "▲" : "▼"} {change >= 0 ? "+" : ""}{change.toFixed(4)}
        </span>
        <span className={`text-preset-5 ${isPositive ? "text-fx-green" : "text-fx-red"} w-16 text-right`}>
          {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
        </span>
      </div>
    </button>
  )
}
