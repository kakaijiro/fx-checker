const modules = import.meta.glob<string>("/src/assets/flags/*.png", {
  eager: true,
  query: "?url",
  import: "default",
})

export function getLocalFlagUrl(countryCode: string): string | undefined {
  return modules[`/src/assets/flags/${countryCode.toLowerCase()}.png`]
}
