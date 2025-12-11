"use client"

// use native <img> instead of next/image to avoid missing next types
import enProjects from "../locales/en.json"
import ruProjects from "../locales/ru.json"
import uzProjects from "../locales/uz.json"

type Project = {
  id: number
  title: string
  description: string
  tags: string[]
  link: string
  image: string
}

type ProjectsData = {
  title: string
  subtitle: string
  list: Project[]
}

interface ProjectsProps {
  locale: string
}

export function Projects({ locale }: ProjectsProps) {
  // Tilga qarab projects JSON tanlash
  const projects: ProjectsData =
    ((locale === "uz" ? uzProjects : locale === "ru" ? ruProjects : enProjects).projects as ProjectsData)

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="space-y-12">
          {/* Title & Subtitle */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">{projects.title}</h1>
            <p className="text-lg text-muted-foreground">{projects.subtitle}</p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.list.map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-lg overflow-hidden border border-border/40 hover:border-border/80 transition-all duration-300 sabzi-shadow hover:sabzi-shadow-lg"
              >
                {/* Project Image */}
                <div className="aspect-video relative bg-foreground/5 flex items-center justify-center overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image.replace("/public", "")}
                      alt={project.title}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <svg
                      className="w-12 h-12 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm prose-text">{project.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-foreground/5 border border-border/40 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
