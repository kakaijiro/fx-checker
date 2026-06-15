import logoUrl from "@/assets/logo/Logo.png"

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-4 md:py-5 w-full shrink-0">
      <div className="flex items-center">
        <img src={logoUrl} alt="FX_CHECKER" className="h-9 w-auto" />
      </div>
      <span className="hidden sm:block text-preset-4 text-neutral-200">55 CURRENCIES · EOD · ECB DATA</span>
    </header>
  )
}
