"use client"

import { getDictionary } from "@/lib/i18n"

export function Footer({ locale }: { locale: string }) {
  const dict = getDictionary(locale)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 py-8 md:py-12 mt-16">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {dict.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded px-1 py-1"
            >
              {dict.footer.privacy}
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded px-1 py-1"
            >
              {dict.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
