import LogItem from "@/components/LogItem"
import type { LogEntry } from "@/types"

interface LogPageProps {
  entries: LogEntry[]
  onDelete: (id: string) => void
}

export default function LogPage({ entries, onDelete }: LogPageProps) {
  const sorted = [...entries].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between mb-2">
        <p className="text-preset-3 text-neutral-200">
          {entries.length} CONVERSION{entries.length !== 1 ? "S" : ""} LOGGED
        </p>
      </div>

      {sorted.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-preset-3 text-neutral-200">NO CONVERSIONS LOGGED</p>
          <p className="text-preset-5 text-neutral-400">
            Click LOG CONVERSION in the converter to save a record
          </p>
        </div>
      ) : (
        sorted.map((entry) => (
          <LogItem key={entry.id} entry={entry} onDelete={onDelete} />
        ))
      )}
    </div>
  )
}
