import type { Currency } from "@/types"
import { getLocalFlagUrl } from "./flags"

export const CURRENCIES: Currency[] = [
  { code: "AUD", name: "Australian Dollar", countryCode: "au" },
  { code: "BDT", name: "Bangladeshi Taka", countryCode: "bd" },
  { code: "BGN", name: "Bulgarian Lev", countryCode: "bg" },
  { code: "BRL", name: "Brazilian Real", countryCode: "br" },
  { code: "CAD", name: "Canadian Dollar", countryCode: "ca" },
  { code: "CHF", name: "Swiss Franc", countryCode: "ch" },
  { code: "CNY", name: "Chinese Yuan", countryCode: "cn" },
  { code: "CZK", name: "Czech Koruna", countryCode: "cz" },
  { code: "DKK", name: "Danish Krone", countryCode: "dk" },
  { code: "EUR", name: "Euro", countryCode: "eu" },
  { code: "GBP", name: "British Pound", countryCode: "gb" },
  { code: "HKD", name: "Hong Kong Dollar", countryCode: "hk" },
  { code: "HUF", name: "Hungarian Forint", countryCode: "hu" },
  { code: "IDR", name: "Indonesian Rupiah", countryCode: "id" },
  { code: "ILS", name: "Israeli Shekel", countryCode: "il" },
  { code: "INR", name: "Indian Rupee", countryCode: "in" },
  { code: "ISK", name: "Icelandic Króna", countryCode: "is" },
  { code: "JPY", name: "Japanese Yen", countryCode: "jp" },
  { code: "KRW", name: "South Korean Won", countryCode: "kr" },
  { code: "MXN", name: "Mexican Peso", countryCode: "mx" },
  { code: "MYR", name: "Malaysian Ringgit", countryCode: "my" },
  { code: "NOK", name: "Norwegian Krone", countryCode: "no" },
  { code: "NZD", name: "New Zealand Dollar", countryCode: "nz" },
  { code: "PHP", name: "Philippine Peso", countryCode: "ph" },
  { code: "PLN", name: "Polish Złoty", countryCode: "pl" },
  { code: "RON", name: "Romanian Leu", countryCode: "ro" },
  { code: "SEK", name: "Swedish Krona", countryCode: "se" },
  { code: "SGD", name: "Singapore Dollar", countryCode: "sg" },
  { code: "THB", name: "Thai Baht", countryCode: "th" },
  { code: "TRY", name: "Turkish Lira", countryCode: "tr" },
  { code: "USD", name: "US Dollar", countryCode: "us" },
  { code: "ZAR", name: "South African Rand", countryCode: "za" },
]

export const CURRENCY_MAP = new Map(CURRENCIES.map((c) => [c.code, c]))

export const LIVE_MARKET_PAIRS = [
  "EUR/USD",
  "USD/JPY",
  "GBP/USD",
  "USD/CHF",
  "EUR/GBP",
  "AUD/USD",
  "USD/CAD",
]

export function getFlagUrl(countryCode: string, size: 20 | 40 | 80 = 20): string {
  return getLocalFlagUrl(countryCode) ?? `https://flagcdn.com/w${size}/${countryCode.toLowerCase()}.png`
}

export function getCurrency(code: string): Currency | undefined {
  return CURRENCY_MAP.get(code)
}
