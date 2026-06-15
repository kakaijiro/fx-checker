import { getFlagUrl, getCurrency } from "@/data/currencies"

interface FavoriteItemProps {
  from: string
  to: string
  rate?: number
  changePercent?: number
  loading?: boolean
  onRemove?: () => void
  onClick?: () => void
}

function formatRate(rate: number): string {
  if (rate >= 100) return rate.toFixed(2)
  if (rate >= 10) return rate.toFixed(3)
  return rate.toFixed(4)
}

export default function FavoriteItem({
  from,
  to,
  rate,
  changePercent,
  loading,
  onRemove,
  onClick,
}: FavoriteItemProps) {
  const fromCurrency = getCurrency(from)
  const toCurrency = getCurrency(to)
  const isPositive = (changePercent ?? 0) >= 0

  return (
    <div className="flex items-center justify-between px-5 py-4 rounded-[12px] bg-neutral-700 border border-neutral-600">

      {/* Left: pair info (clickable) */}
      <button
        onClick={onClick}
        className="flex items-center gap-2 flex-1 text-left min-w-0 mr-4"
      >
        <img
          src={getFlagUrl(fromCurrency?.countryCode ?? from.slice(0, 2).toLowerCase())}
          alt={from}
          className="w-8 h-8 rounded-full object-cover shrink-0"
        />
        <span className="text-preset-4 text-neutral-50 shrink-0">{from}</span>

        <svg width="10" height="10" viewBox="0 0 10.4941 10.3711" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mx-1" aria-hidden>
          <path d="M5.10938 0.0878906C5.20312 -0.0292969 5.39062 -0.0292969 5.50781 0.0878906L10.4062 4.98633C10.5234 5.10352 10.5234 5.26758 10.4062 5.38477L5.50781 10.2832C5.39062 10.4004 5.20312 10.4004 5.10938 10.2832L4.64062 9.83789C4.52344 9.7207 4.52344 9.5332 4.64062 9.43945L8.27344 5.7832H0.28125C0.117188 5.7832 0 5.66602 0 5.50195V4.8457C0 4.70508 0.117188 4.56445 0.28125 4.56445H8.27344L4.64062 0.931641C4.52344 0.837891 4.52344 0.650391 4.64062 0.533203L5.10938 0.0878906Z" fill="#9d9d9d" />
        </svg>

        <img
          src={getFlagUrl(toCurrency?.countryCode ?? to.slice(0, 2).toLowerCase())}
          alt={to}
          className="w-8 h-8 rounded-full object-cover shrink-0"
        />
        <span className="text-preset-4 text-neutral-50 shrink-0">{to}</span>
      </button>

      {/* Right: rate + change% + star */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-preset-3-medium text-neutral-50">
            {loading || rate === undefined ? "—" : formatRate(rate)}
          </span>
          <span className={`text-preset-5 ${
            loading || changePercent === undefined
              ? "text-neutral-400"
              : isPositive ? "text-fx-green" : "text-fx-red"
          }`}>
            {loading || changePercent === undefined
              ? "—"
              : `${isPositive ? "▲ +" : "▼ "}${Math.abs(changePercent).toFixed(2)}%`}
          </span>
        </div>

        {onRemove && (
          <button
            onClick={onRemove}
            className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-lime-500 bg-lime-500 shrink-0 transition-colors hover:bg-neutral-600 hover:border-neutral-500"
            title="Remove from favorites"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M8 2l1.8 3.6L14 6.3l-3 2.9.7 4.1L8 11.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z"
                fill="#0a0a0a"
                stroke="#0a0a0a"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
