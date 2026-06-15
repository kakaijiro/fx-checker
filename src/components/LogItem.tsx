import type { LogEntry } from "@/types"
import { getFlagUrl, getCurrency } from "@/data/currencies"

interface LogItemProps {
  entry: LogEntry
  onDelete?: (id: string) => void
}

export default function LogItem({ entry, onDelete }: LogItemProps) {
  const date = new Date(entry.timestamp)
  const formatted = date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  const fromCurrency = getCurrency(entry.from)
  const toCurrency = getCurrency(entry.to)

  return (
    <div className="flex items-center justify-between px-5 py-4 rounded-[12px] bg-neutral-700 border border-neutral-600">

      {/* Left: from flag + content */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <img
          src={getFlagUrl(fromCurrency?.countryCode ?? entry.from.slice(0, 2).toLowerCase())}
          alt={entry.from}
          className="w-8 h-8 rounded-full object-cover shrink-0"
        />

        <div className="flex flex-col gap-1 min-w-0">
          {/* Upper: amount from → to-flag result to */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-preset-4 text-neutral-50">
              {entry.amount.toLocaleString()} {entry.from}
            </span>

            <svg width="10" height="10" viewBox="0 0 10.4941 10.3711" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden>
              <path d="M5.10938 0.0878906C5.20312 -0.0292969 5.39062 -0.0292969 5.50781 0.0878906L10.4062 4.98633C10.5234 5.10352 10.5234 5.26758 10.4062 5.38477L5.50781 10.2832C5.39062 10.4004 5.20312 10.4004 5.10938 10.2832L4.64062 9.83789C4.52344 9.7207 4.52344 9.5332 4.64062 9.43945L8.27344 5.7832H0.28125C0.117188 5.7832 0 5.66602 0 5.50195V4.8457C0 4.70508 0.117188 4.56445 0.28125 4.56445H8.27344L4.64062 0.931641C4.52344 0.837891 4.52344 0.650391 4.64062 0.533203L5.10938 0.0878906Z" fill="#9d9d9d" />
            </svg>

            <img
              src={getFlagUrl(toCurrency?.countryCode ?? entry.to.slice(0, 2).toLowerCase())}
              alt={entry.to}
              className="w-6 h-6 rounded-full object-cover shrink-0"
            />

            <span className="text-preset-4 text-neutral-50">
              {entry.result.toLocaleString("en-US", { maximumFractionDigits: 2 })} {entry.to}
            </span>
          </div>

          {/* Lower: rate · datetime */}
          <span className="text-preset-6 text-neutral-200">
            {entry.rate.toFixed(4)} · {formatted.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Trash button */}
      {onDelete && (
        <button
          onClick={() => onDelete(entry.id)}
          className="ml-4 shrink-0 text-neutral-400 hover:text-fx-red transition-colors p-1"
          title="Delete log entry"
        >
          <svg width="11" height="12" viewBox="0 0 10.5 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M10.125 1.875C10.3125 1.875 10.5 2.0625 10.5 2.25V2.625C10.5 2.83594 10.3125 3 10.125 3H9.75L9.23438 10.9453C9.21094 11.5313 8.69531 12 8.10938 12H2.36719C1.78125 12 1.26563 11.5313 1.24219 10.9453L0.75 3H0.375C0.164063 3 0 2.83594 0 2.625V2.25C0 2.0625 0.164063 1.875 0.375 1.875H2.29688L3.09375 0.5625C3.28125 0.257813 3.70313 0 4.05469 0H6.42188C6.77344 0 7.19531 0.257813 7.38281 0.5625L8.17969 1.875H10.125ZM4.05469 1.125L3.60938 1.875H6.86719L6.42188 1.125H4.05469ZM8.10938 10.875L8.60156 3H1.875L2.36719 10.875H8.10938Z" fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  )
}
