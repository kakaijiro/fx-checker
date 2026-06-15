interface StatsBarProps {
  open: number | null
  last: number | null
  change: number | null
  changePercent: number | null
}

function StatCard({
  label,
  value,
  isChange,
}: {
  label: string
  value: number | null
  isChange?: boolean
}) {
  const isPositive = value !== null && value >= 0
  const textColor = isChange
    ? value === null
      ? "text-neutral-50"
      : isPositive
        ? "text-fx-green"
        : "text-fx-red"
    : "text-neutral-50"

  return (
    <div className="bg-neutral-700 border border-neutral-600 rounded-[16px] px-4 md:px-5 py-3 flex flex-col gap-3 md:gap-4 flex-1 md:w-[140px] md:flex-none min-w-0">
      <p className="text-[11px] md:text-preset-4 text-neutral-50 opacity-70 tracking-[1px] whitespace-nowrap">{label}</p>
      <p className={`text-[16px] md:text-preset-2 ${textColor} whitespace-nowrap`}>
        {value === null
          ? "—"
          : isChange
            ? `${isPositive ? "▲ +" : "▼ "}${value.toFixed(label === "% CHANGE" ? 2 : 4)}${label === "% CHANGE" ? "%" : ""}`
            : value.toFixed(4)}
      </p>
    </div>
  )
}

export default function StatsBar({ open, last, change, changePercent }: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 md:flex md:flex-nowrap items-stretch gap-2 md:gap-4 w-full md:w-auto">
      <StatCard label="OPEN" value={open} />
      <StatCard label="LAST" value={last} />
      <StatCard label="CHANGE" value={change} isChange />
      <StatCard label="% CHANGE" value={changePercent} isChange />
    </div>
  )
}
