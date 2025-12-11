"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function LanguageSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname()

  const changeLocale = (newLocale: string) => {
    const segments = pathname.split("/")
    segments[1] = newLocale
    return segments.join("/")
  }

  return (
    <div className="flex items-center gap-2">
      {(["en", "ru", "uz"] as const).map((lang) => (
        <Link
          key={lang}
          href={changeLocale(lang)}
          aria-label={`Switch to ${lang === "en" ? "English" : lang === "ru" ? "Russian" : "Uzbek"}`}
          className={`px-2 py-1 text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
            locale === lang ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {lang.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
