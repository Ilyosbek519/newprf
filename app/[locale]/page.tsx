import { Hero } from "@/components/hero"
import { About } from "@/components/about"

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <>
      <Hero locale={locale} />
      <About locale={locale} />
    </>
  )
}
