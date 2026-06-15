import { useState } from "react"
import { CURRENCIES, getFlagUrl } from "@/data/currencies"
import type { Currency } from "@/types"

interface CurrencyPickerProps {
  onSelect: (currency: Currency) => void
  onClose: () => void
  excludeCode?: string
}

export default function CurrencyPicker({ onSelect, onClose, excludeCode }: CurrencyPickerProps) {
  const [search, setSearch] = useState("")

  const filtered = CURRENCIES.filter(
    (c) =>
      c.code !== excludeCode &&
      (c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.name.toLowerCase().includes(search.toLowerCase())),
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-neutral-700 border border-neutral-500 rounded-[20px] w-[400px] max-h-[520px] flex flex-col shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-neutral-600">
          <p className="text-preset-3 text-neutral-50 mb-3">SELECT CURRENCY</p>
          <input
            type="text"
            placeholder="SEARCH..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="w-full bg-neutral-600 border border-neutral-500 rounded-[8px] px-4 py-2.5 text-preset-5 text-neutral-50 placeholder:text-neutral-200 outline-none focus:border-lime-500 transition-colors"
          />
        </div>
        <div className="overflow-y-auto flex-1 p-2">
          {filtered.map((currency) => (
            <button
              key={currency.code}
              onClick={() => { onSelect(currency); onClose() }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-[8px] hover:bg-neutral-600 transition-colors text-left"
            >
              <img
                src={getFlagUrl(currency.countryCode)}
                alt={currency.code}
                className="w-5 h-4 object-cover rounded-[2px]"
              />
              <span className="text-preset-4 text-neutral-50">{currency.code}</span>
              <span className="text-preset-5 text-neutral-200">{currency.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
