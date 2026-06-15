export interface Currency {
  code: string
  name: string
  countryCode: string
}

export interface FxRate {
  from: string
  to: string
  rate: number
  date: string
}

export interface ChartDataPoint {
  date: string
  rate: number
}

export interface Favorite {
  from: string
  to: string
}

export interface LogEntry {
  id: string
  from: string
  to: string
  amount: number
  result: number
  rate: number
  timestamp: string
}

export interface LiveRate {
  pair: string
  rate: number
  change: number
  changePercent: number
}

export type TimePeriod = "1D" | "1W" | "1M" | "3M" | "1Y" | "5Y"
