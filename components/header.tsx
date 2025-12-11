"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { LanguageSwitcher } from "./language-switcher"
import { CurrencyTicker } from "./currency-ticker"
import { getDictionary } from "@/lib/i18n"

export function Header({ locale }: { locale: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const dict = getDictionary(locale)

  const isActive = (href: string) => {
    return pathname.includes(href.split("/").pop() || "")
  }

  return (
    <>
      <div className="border-b border-border/40 bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/30 px-4 py-2">
        <div className="container mx-auto max-w-5xl flex justify-end">
          <CurrencyTicker />
        </div>
      </div>

      <header className="sticky top-12 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container mx-auto max-w-5xl px-4 h-16 flex items-center justify-between">
          <Link
            href={`/${locale}`}
            className="font-medium text-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded px-2 py-1"
            aria-label="Home"
          >
            {dict.header.logo}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href={`/${locale}`}
              className={`text-sm transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded px-2 py-1 ${
                pathname === `/${locale}` ? "text-foreground font-medium" : "text-muted-foreground"
              }`}
            >
              {dict.nav.home}
            </Link>
            <Link
              href={`/${locale}/projects`}
              className={`text-sm transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded px-2 py-1 ${
                isActive("/projects") ? "text-foreground font-medium" : "text-muted-foreground"
              }`}
            >
              {dict.nav.projects}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className={`text-sm transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded px-2 py-1 ${
                isActive("/contact") ? "text-foreground font-medium" : "text-muted-foreground"
              }`}
            >
              {dict.nav.contact}
            </Link>

            <div className="flex items-center gap-4 border-l border-border/40 pl-4">
              <ThemeToggle />
              <LanguageSwitcher locale={locale} />
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <LanguageSwitcher locale={locale} />
          </div>
        </nav>
      </header>
    </>
  )
}
