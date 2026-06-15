import { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Header from "@/components/Header"
import LivemarketsTicker from "@/components/LivemarketsTicker"
import Converter from "@/components/Converter"
import TabNav from "@/components/TabNav"
import HistoryPage from "@/pages/HistoryPage"
import ComparePage from "@/pages/ComparePage"
import FavoritesPage from "@/pages/FavoritesPage"
import LogPage from "@/pages/LogPage"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import type { Favorite, LogEntry } from "@/types"

export default function App() {
  const [fromCode, setFromCode] = useState("USD")
  const [toCode, setToCode] = useState("EUR")
  const [favorites, setFavorites] = useLocalStorage<Favorite[]>("fx-favorites", [])
  const [logEntries, setLogEntries] = useLocalStorage<LogEntry[]>("fx-log", [])

  const isFavorited = favorites.some((f) => f.from === fromCode && f.to === toCode)

  function handleToggleFavorite() {
    if (isFavorited) {
      setFavorites((prev) => prev.filter((f) => !(f.from === fromCode && f.to === toCode)))
    } else {
      setFavorites((prev) => [...prev, { from: fromCode, to: toCode }])
    }
  }

  function handleTogglePairFavorite(from: string, to: string) {
    const exists = favorites.some((f) => f.from === from && f.to === to)
    if (exists) {
      setFavorites((prev) => prev.filter((f) => !(f.from === from && f.to === to)))
    } else {
      setFavorites((prev) => [...prev, { from, to }])
    }
  }

  function handleLogConversion(entry: Omit<LogEntry, "id" | "timestamp">) {
    const newEntry: LogEntry = {
      ...entry,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    }
    setLogEntries((prev) => [newEntry, ...prev])
  }

  function handleRemoveFavorite(from: string, to: string) {
    setFavorites((prev) => prev.filter((f) => !(f.from === from && f.to === to)))
  }

  function handleSelectFavorite(from: string, to: string) {
    setFromCode(from)
    setToCode(to)
  }

  function handleDeleteLog(id: string) {
    setLogEntries((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-neutral-900 flex flex-col font-mono">
        <Header />
        <LivemarketsTicker />

        {/* Main content area */}
        <main className="flex flex-col items-center px-4 md:px-8 py-6 md:py-12 gap-6 md:gap-8 flex-1">
          <div className="w-full max-w-[1100px] flex flex-col gap-8">
            <Converter
              fromCode={fromCode}
              toCode={toCode}
              onFromChange={setFromCode}
              onToChange={setToCode}
              isFavorited={isFavorited}
              onToggleFavorite={handleToggleFavorite}
              onLogConversion={handleLogConversion}
            />

            {/* Tabs + Tab content */}
            <div className="flex flex-col gap-5">
              <TabNav
                favoritesCount={favorites.length}
                logCount={logEntries.length}
              />

              <Routes>
                <Route path="/" element={<Navigate to="/history" replace />} />
                <Route
                  path="/history"
                  element={<HistoryPage from={fromCode} to={toCode} />}
                />
                <Route
                  path="/compare"
                  element={
                    <ComparePage
                      fromCode={fromCode}
                      favorites={favorites}
                      onToggleFavorite={handleTogglePairFavorite}
                    />
                  }
                />
                <Route
                  path="/favorites"
                  element={
                    <FavoritesPage
                      favorites={favorites}
                      onRemove={handleRemoveFavorite}
                      onSelect={handleSelectFavorite}
                    />
                  }
                />
                <Route
                  path="/log"
                  element={<LogPage entries={logEntries} onDelete={handleDeleteLog} />}
                />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </BrowserRouter>
  )
}
