import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Code2, Layers, Zap } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 md:py-36 max-w-7xl mx-auto">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/8 blur-3xl" />
        </div>

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for work
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6">
            Cloud
            <br />
            <span className="text-gradient">DevOps</span>
            <br />
            &amp; Infrastructure
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            I design and manage scalable cloud infrastructure, automate
            deployments, and ensure reliable, secure systems. Passionate
            about DevOps, cloud technologies, and performance optimization.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-brand text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              View My Work
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-card text-foreground font-semibold rounded-xl hover:bg-muted/50 transition-colors"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/projects"
            className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
              <Code2 className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Projects</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              A curated selection of apps, tools, and experiments built with
              modern technologies.
            </p>
            <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
              Explore projects <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            to="/certifications"
            className="group relative p-8 rounded-2xl border border-border bg-card hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition-colors">
              <Layers className="text-secondary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Certifications</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Certifications and achievements.
            </p>
            <span className="inline-flex items-center gap-1 text-secondary text-sm font-medium group-hover:gap-2 transition-all">
              View certifications <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            to="/about"
            className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
              <Zap className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">About Me</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Learn about my background, skills, and what drives me to build
              great things.
            </p>
            <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
              Learn more <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <section className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl border border-border bg-card/50">
          {[
            { value: '1+', label: 'Years DevOps Journey' },
            { value: 'Daily', label: 'Hands-on Practice' },
            { value: 'Open', label: 'To Opportunities' },
            { value: '∞', label: 'Curiosity Level' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
