import type React from "react"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const generateStaticParams = async () => {
  return [{ locale: "en" }, { locale: "ru" }, { locale: "uz" }]
}

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description: "Junior Frontend Developer - Building beautiful, accessible web experiences",
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <>
      <Header locale={locale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </>
  )
}
