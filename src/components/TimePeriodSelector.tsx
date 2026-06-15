import { cn } from "@/lib/utils"
import type { TimePeriod } from "@/types"

const PERIODS: TimePeriod[] = ["1D", "1W", "1M", "3M", "1Y", "5Y"]

interface TimePeriodSelectorProps {
  value: TimePeriod
  onChange: (period: TimePeriod) => void
}

export default function TimePeriodSelector({ value, onChange }: TimePeriodSelectorProps) {
  return (
    <div className="bg-neutral-700 flex items-center p-[2px] rounded-[8px] shrink-0">
      {PERIODS.map((period) => (
        <button
          key={period}
          onClick={() => onChange(period)}
          className={cn(
            "px-4 py-3 rounded-[8px] text-preset-5 transition-colors",
            period === value
              ? "bg-neutral-500 text-neutral-50"
              : "text-neutral-200 hover:text-neutral-50",
          )}
        >
          {period}
        </button>
      ))}
    </div>
  )
}
