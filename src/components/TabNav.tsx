import { NavLink } from "react-router-dom"
import { cn } from "@/lib/utils"

interface Tab {
  path: string
  label: string
  badge?: number
}

const TABS: Tab[] = [
  { path: "/history", label: "HISTORY" },
  { path: "/compare", label: "COMPARE" },
  { path: "/favorites", label: "FAVORITES" },
  { path: "/log", label: "LOG" },
]

interface TabNavProps {
  favoritesCount?: number
  logCount?: number
}

export default function TabNav({ favoritesCount = 0, logCount = 0 }: TabNavProps) {
  const tabs = TABS.map((t) => ({
    ...t,
    badge:
      t.path === "/favorites"
        ? favoritesCount
        : t.path === "/log"
          ? logCount
          : undefined,
  }))

  return (
    <div className="flex items-end gap-1 md:gap-2 border-b border-neutral-600 w-full shrink-0 overflow-x-auto">
      {tabs.map((tab) => (
        <NavLink key={tab.path} to={tab.path} className="shrink-0">
          {({ isActive }) => (
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 h-10 px-4">
                <span
                  className={cn(
                    "text-preset-3 whitespace-nowrap",
                    isActive ? "text-neutral-50" : "text-neutral-200",
                  )}
                >
                  {tab.label}
                </span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-lime-800 text-preset-6 text-lime-500">
                    {tab.badge}
                  </span>
                )}
              </div>
              <div
                className={cn(
                  "h-[2px] w-full",
                  isActive ? "bg-lime-500" : "bg-transparent",
                )}
              />
            </div>
          )}
        </NavLink>
      ))}
    </div>
  )
}
