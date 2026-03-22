import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github, ArrowRight, BookOpen } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function imgUrl(src: string, w?: number, h?: number, fitType: string = 'cover') {
  return src
}

const fallbackColors = [
  'from-primary/20 to-secondary/20',
  'from-secondary/20 to-primary/20',
  'from-primary/15 to-primary/5',
  'from-secondary/15 to-secondary/5',
]

function Projects() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-medium mb-4 uppercase tracking-widest">
          Work
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4">
          Selected <span className="text-gradient">Projects</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          A curated selection of projects I've built — from side experiments to
          production systems.
        </p>
      </div>

      {/* Featured project (first item) */}
      {allProjects.length > 0 && (
        <div className="mb-8 group relative rounded-3xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image side */}
            <div className="relative h-64 lg:h-auto min-h-[320px] overflow-hidden">
              {allProjects[0].image ? (
                <img
                  src={imgUrl(allProjects[0].image, 800, 600, "cover")}
                  alt={allProjects[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${fallbackColors[0]} flex items-center justify-center`}>
                  <span className="text-7xl font-black text-foreground/10 tracking-tighter">
                    {allProjects[0].title.slice(0, 2).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  Featured
                </span>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-black tracking-tight mb-3">
                  {allProjects[0].title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {allProjects[0].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {allProjects[0].tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-muted/50 text-muted-foreground border-border text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                {allProjects[0].medium && (
                  <a
                    href={allProjects[0].medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-muted/30 text-foreground font-medium rounded-xl hover:bg-muted/60 transition-colors text-sm"
                  >
                    <BookOpen size={16} />
                    Medium
                  </a>
                )}
                {allProjects[0].github && (
                  <a
                    href={allProjects[0].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-muted/30 text-foreground font-medium rounded-xl hover:bg-muted/60 transition-colors text-sm"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                )}
                {allProjects[0].liveUrl && (
                  <a
                    href={allProjects[0].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-brand text-white font-medium rounded-xl hover:opacity-90 transition-opacity text-sm"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rest of projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allProjects.slice(1).map((project, i) => (
          <div
            key={project._meta.path}
            className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-all duration-300 flex flex-col"
          >
            {/* Image / placeholder */}
            <div className="relative w-full overflow-hidden flex-shrink-0">
              {project.image ? (
                <img
                  src={imgUrl(project.image, 800, 600, "contain")}
                  alt={project.title}
                  className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${fallbackColors[(i + 1) % fallbackColors.length]} flex items-center justify-center`}>
                  <span className="text-6xl font-black text-foreground/10 tracking-tighter">
                    {project.title.slice(0, 2).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-muted/50 text-muted-foreground border-border text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {project.medium && (
                  <a
                    href={project.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
                  >
                    <BookOpen size={14} />
                    Medium
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                    <ArrowRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
