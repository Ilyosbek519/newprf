"use client"

import { getDictionary } from "@/lib/i18n"

export function About({ locale }: { locale: string }) {
  const dict = getDictionary(locale)

  return (
    <section className="py-16 md:py-24 border-t border-border/40">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">{dict.about.title}</h2>
            <div className="space-y-4 prose-text">
              <p>{dict.about.intro}</p>
              <p>{dict.about.experience}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 sabzi-shadow border border-border/40">
              <h3 className="font-semibold mb-4">{dict.about.skills}</h3>
              <div className="flex flex-wrap gap-2">
                {dict.about.skillsList.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-foreground/5 border border-border/40 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 sabzi-shadow border border-border/40">
              <h3 className="font-semibold mb-4">{dict.about.focus}</h3>
              <ul className="space-y-2 text-sm prose-text">
                {dict.about.focusList.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-accent mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
