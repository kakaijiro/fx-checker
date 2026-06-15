import { getFlagUrl, getCurrency } from "@/data/currencies"

interface CompareItemProps {
  fromCode: string
  toCode: string
  rate: number
  loading: boolean
  isFavorited: boolean
  onToggleFavorite: () => void
}

function formatBigAmount(rate: number): string {
  const amount = rate * 1000
  if (rate >= 100) {
    return Math.round(amount).toLocaleString("en-US")
  }
  return amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function formatUnitRate(rate: number): string {
  if (rate >= 100) return rate.toFixed(2)
  if (rate >= 10) return rate.toFixed(3)
  return rate.toFixed(4)
}

export default function CompareItem({
  toCode,
  rate,
  loading,
  isFavorited,
  onToggleFavorite,
}: CompareItemProps) {
  const currency = getCurrency(toCode)

  return (
    <div className="flex items-center justify-between px-5 py-4 rounded-[12px] bg-neutral-700 border border-neutral-600">
      <div className="flex items-center gap-4">
        <img
          src={getFlagUrl(currency?.countryCode ?? toCode.slice(0, 2).toLowerCase(), 40)}
          alt={toCode}
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />
        <div className="flex flex-col gap-0.5">
          <span className="text-preset-4 text-neutral-50">{toCode}</span>
          <span className="text-preset-5 text-neutral-400">{currency?.name ?? toCode}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-preset-3-medium text-neutral-50">
            {loading ? "—" : formatBigAmount(rate)}
          </span>
          <span className="text-preset-5 text-neutral-400">
            {loading ? "" : `@ ${formatUnitRate(rate)}`}
          </span>
        </div>

        <button
          onClick={onToggleFavorite}
          className={`w-9 h-9 flex items-center justify-center rounded-[8px] border transition-colors shrink-0 ${
            isFavorited
              ? "bg-lime-500 border-lime-500"
              : "bg-neutral-600 border-neutral-500 hover:border-lime-500"
          }`}
          title={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M8 2l1.8 3.6L14 6.3l-3 2.9.7 4.1L8 11.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z"
              fill={isFavorited ? "#0a0a0a" : "none"}
              stroke={isFavorited ? "#0a0a0a" : "#cef739"}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
