import CompareItem from "@/components/CompareItem"
import { useFxRate } from "@/hooks/useFxRate"
import type { Favorite } from "@/types"

const COMPARE_CURRENCIES = ["GBP", "JPY", "CHF", "CAD", "AUD", "INR", "CNY", "BDT"]

interface ComparePageProps {
  fromCode: string
  favorites: Favorite[]
  onToggleFavorite: (from: string, to: string) => void
}

function CompareRow({
  fromCode,
  toCode,
  isFavorited,
  onToggleFavorite,
}: {
  fromCode: string
  toCode: string
  isFavorited: boolean
  onToggleFavorite: () => void
}) {
  const { data, loading } = useFxRate(fromCode, toCode)
  return (
    <CompareItem
      fromCode={fromCode}
      toCode={toCode}
      rate={data?.rate ?? 0}
      loading={loading}
      isFavorited={isFavorited}
      onToggleFavorite={onToggleFavorite}
    />
  )
}

export default function ComparePage({ fromCode, favorites, onToggleFavorite }: ComparePageProps) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between mb-2">
        <p className="text-preset-5 text-neutral-400">
          MULTI-CURRENCY{" "}
          <span className="text-neutral-50 font-bold">1,000 FROM {fromCode}</span>
        </p>
        <p className="text-preset-5 text-neutral-400">{COMPARE_CURRENCIES.length} PAIRS</p>
      </div>

      {COMPARE_CURRENCIES.map((toCode) => (
        <CompareRow
          key={toCode}
          fromCode={fromCode}
          toCode={toCode}
          isFavorited={favorites.some((f) => f.from === fromCode && f.to === toCode)}
          onToggleFavorite={() => onToggleFavorite(fromCode, toCode)}
        />
      ))}
    </div>
  )
}
