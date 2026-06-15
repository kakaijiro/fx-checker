import { useState } from "react"
import { getFlagUrl, getCurrency } from "@/data/currencies"
import { useFxRate } from "@/hooks/useFxRate"
import type { Currency, LogEntry } from "@/types"
import CurrencyPicker from "./CurrencyPicker"

interface ConverterProps {
  fromCode: string
  toCode: string
  onFromChange: (code: string) => void
  onToChange: (code: string) => void
  isFavorited: boolean
  onToggleFavorite: () => void
  onLogConversion: (entry: Omit<LogEntry, "id" | "timestamp">) => void
}

export default function Converter({
  fromCode,
  toCode,
  onFromChange,
  onToChange,
  isFavorited,
  onToggleFavorite,
  onLogConversion,
}: ConverterProps) {
  const [amount, setAmount] = useState("1000")
  const [pickerTarget, setPickerTarget] = useState<"from" | "to" | null>(null)
  const { data: rateData, loading, error } = useFxRate(fromCode, toCode)

  const rate = rateData?.rate ?? 0
  const numAmount = parseFloat(amount) || 0
  const result = numAmount * rate
  const displayAmount = numAmount ? numAmount.toLocaleString("en-US") : ""

  const fromCurrency = getCurrency(fromCode)
  const toCurrency = getCurrency(toCode)

  function handleSwap() {
    onFromChange(toCode)
    onToChange(fromCode)
  }

  function handleSelectCurrency(currency: Currency) {
    if (pickerTarget === "from") onFromChange(currency.code)
    else if (pickerTarget === "to") onToChange(currency.code)
    setPickerTarget(null)
  }

  function handleLogConversion() {
    if (rate === 0) return
    onLogConversion({ from: fromCode, to: toCode, amount: numAmount, result, rate })
  }

  const rateDisplay = loading
    ? "LOADING..."
    : error
      ? "API ERROR"
      : `1 ${fromCode} = ${rate.toFixed(4)} ${toCode}`

  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        <p className="text-preset-2 text-neutral-50">CHECK THE RATE</p>

        <div className="bg-neutral-700 rounded-[20px] shadow-[0_12px_40px_rgba(0,0,0,0.4)] overflow-hidden">
          {/* SEND / Swap / RECEIVE — stacked on mobile, side-by-side on md+ */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 items-center p-4 md:p-5">

            {/* SEND */}
            <div className="w-full md:flex-1 md:min-w-0 bg-neutral-600 border border-neutral-500 rounded-[16px] p-4 md:p-5 flex flex-col gap-4 md:gap-5">
              <span className="text-preset-4 text-neutral-100">SEND</span>
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={displayAmount}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/,/g, "")
                    if (raw === "" || /^\d*\.?\d*$/.test(raw)) setAmount(raw)
                  }}
                  className="text-[32px] md:text-[40px] font-bold leading-none tracking-[-0.5px] text-neutral-50 bg-transparent outline-none flex-1 min-w-0 mr-3 border-b border-neutral-600 pb-0"
                  placeholder="0"
                />
                <button
                  onClick={() => setPickerTarget("from")}
                  className="flex items-center gap-2 bg-neutral-500 border border-neutral-400 rounded-[8px] p-2.5 hover:border-neutral-200 transition-colors shrink-0"
                >
                  {fromCurrency && (
                    <img
                      src={getFlagUrl(fromCurrency.countryCode)}
                      alt={fromCode}
                      className="w-5 h-4 object-cover rounded-[2px]"
                    />
                  )}
                  <span className="text-preset-4 text-neutral-50">{fromCode}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                    <path d="M2 4l4 4 4-4" stroke="#9d9d9d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Swap button */}
            <button
              onClick={handleSwap}
              className="bg-neutral-600 border border-neutral-500 rounded-[8px] w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0 hover:border-neutral-200 transition-colors rotate-90 md:rotate-0"
              title="Swap currencies"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M4 8h12M14 5l3 3-3 3" stroke="#9d9d9d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 12H4M6 9l-3 3 3 3" stroke="#9d9d9d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* RECEIVE */}
            <div className="w-full md:flex-1 md:min-w-0 bg-neutral-600 border border-neutral-500 rounded-[16px] p-4 md:p-5 flex flex-col gap-4 md:gap-5 overflow-hidden">
              <span className="text-preset-4 text-neutral-100">RECEIVE</span>
              <div className="flex items-center justify-between min-w-0">
                <div className="flex flex-col min-w-0 mr-3">
                  <span className="text-[32px] md:text-[40px] font-bold leading-none tracking-[-0.5px] text-lime-500 truncate">
                    {loading ? "—" : error ? "—" : result.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                  </span>
                  <div className="h-px bg-neutral-600 w-24 md:w-28 mt-1" />
                </div>
                <button
                  onClick={() => setPickerTarget("to")}
                  className="flex items-center gap-2 bg-neutral-500 border border-neutral-400 rounded-[8px] p-2.5 hover:border-neutral-200 transition-colors shrink-0"
                >
                  {toCurrency && (
                    <img
                      src={getFlagUrl(toCurrency.countryCode)}
                      alt={toCode}
                      className="w-5 h-4 object-cover rounded-[2px]"
                    />
                  )}
                  <span className="text-preset-4 text-neutral-50">{toCode}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                    <path d="M2 4l4 4 4-4" stroke="#9d9d9d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom: rate info + action buttons */}
          <div className="border-t border-dashed border-neutral-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 md:px-5 py-3 md:py-4">
            <span className={`text-preset-5 ${error ? "text-fx-red" : "text-neutral-50"}`}>
              {rateDisplay}
            </span>
            <div className="flex items-center gap-2 md:gap-3 w-full sm:w-auto">
              <button
                onClick={onToggleFavorite}
                className={`flex items-center gap-2 px-3 py-2 rounded-[8px] border text-preset-5-medium transition-colors ${
                  isFavorited
                    ? "bg-lime-500 border-lime-500 text-neutral-900"
                    : "bg-neutral-600 border-neutral-500 text-neutral-50 hover:border-lime-500"
                }`}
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
                {isFavorited ? "FAVORITED" : "FAVORITE"}
              </button>
              <button
                onClick={handleLogConversion}
                disabled={rate === 0}
                className="flex items-center gap-2 px-3 py-2 rounded-[8px] border border-lime-500 text-preset-5-medium text-neutral-50 hover:bg-lime-500 hover:text-neutral-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                LOG CONVERSION
              </button>
            </div>
          </div>
        </div>
      </div>

      {pickerTarget && (
        <CurrencyPicker
          onSelect={handleSelectCurrency}
          onClose={() => setPickerTarget(null)}
          excludeCode={pickerTarget === "from" ? toCode : fromCode}
        />
      )}
    </>
  )
}
