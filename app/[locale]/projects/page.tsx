import { Projects } from "@/components/projects"

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return <Projects locale={locale} />
}
