"use client"

import Link from "next/link"
import { getDictionary } from "@/lib/i18n"

export function Hero({ locale }: { locale: string }) {
  const dict = getDictionary(locale)

  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      {/* Decorative background element */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
      </div>

      <div className="container mx-auto max-w-5xl px-4">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">{dict.hero.title}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl">{dict.hero.subtitle}</p>
          </div>

          <p className="prose-text max-w-2xl text-lg">{dict.hero.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href={`/${locale}/projects`}
              className="px-6 py-3 bg-foreground text-background rounded-lg font-medium hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background inline-block text-center"
            >
              {dict.hero.cta}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="px-6 py-3 border border-foreground/20 rounded-lg font-medium hover:border-foreground/40 transition-colors focus:outline-none focus:ring-2 focus:ring-accent inline-block text-center"
            >
              {dict.hero.contact}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
