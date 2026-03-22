import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, MapPin, Briefcase } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: About,
})

const skills = [
  { category: 'Cloud Platforms', items: ['AWS', 'Azure', 'GCP'] },
  { category: 'Containerization', items: ['Docker', 'Kubernetes'] },
  { category: 'CI/CD', items: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'AWS CodePipeline'] },
  { category: 'Monitoring', items: ['Prometheus', 'Grafana', 'Zabbix', 'ELK Stack'] },
  { category: 'Scripting', items: ['Bash', 'Python'] },
  { category: 'Linux', items: ['RedHat', 'RockyLinux'] },
]

const timeline = [
  {
    icon: Briefcase,
    year: 'Aug 2025 – Present',
    title: 'Jr. System Admin Cum DevOps Engineer',
    org: 'Xomic Infotech Pvt. Ltd.',
    description: 'DevOps and IT Infrastructure professional with experience managing Linux production and staging environments, ensuring high availability and minimal downtime. Skilled in CI/CD pipeline implementation using GitLab and Jenkins, system monitoring with Zabbix and Grafana, and automation through Bash scripting to improve operational efficiency and reliability.',
  },
  {
    icon: Briefcase,
    year: 'Jan 2025 - Jun 2025',
    title: 'Linux System Administrator (Intern)',
    org: 'Electromech Cloudtech Pvt. Ltd.',
    description: 'Worked as a Linux Administrator Intern, performing system administration tasks, managing AWS services (EC2, S3, IAM), and supporting CI/CD workflows using GitLab and Jenkins. Gained hands-on experience with Docker containerization and developed foundational knowledge of Kubernetes and cloud infrastructure.',
  },
]

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-medium mb-6 uppercase tracking-widest">
              About Me
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
              Building the
              <br />
              <span className="text-gradient">future</span> of
              <br />
              the DevOps.
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I am a passionate DevOps Engineer with hands-on experience
              managing servers, automating deployments, and maintaining reliable
              infrastructure. I enjoy working with Linux, cloud technologies,
              and CI/CD pipelines to build stable, scalable systems that support
              real-world applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              When I'm not troubleshooting systems or optimizing deployments,
              I'm continuously learning new tools in DevOps and cloud computing,
              experimenting with automation, and improving my technical skills.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-8">
              <MapPin size={16} className="text-primary" />
              Ahmedabad, Gujarat
            </div>
            <div className="flex gap-4">
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-brand text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm"
              >
                View Resume
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-card text-foreground font-semibold rounded-xl hover:bg-muted/50 transition-colors text-sm"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Photo card */}
            <div className="relative rounded-3xl overflow-hidden border border-border">
              <img
                src="/my-photo.jpg"
                alt="Profile photo"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50">
                  <div className="text-lg md:text-xl font-semibold text-foreground">Mohit</div>
                  <div className="text-md md:text-lg text-muted-foreground">DevOps Engineer</div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 px-4 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/25">
              1+ Year
              <div className="text-xs font-normal opacity-80">Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills grid */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-medium mb-4 uppercase tracking-widest">
            Skills & Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
            What I work with
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{
                  color:
                    i % 2 === 0
                      ? 'oklch(0.64 0.28 290)'
                      : 'oklch(0.68 0.22 15)',
                }}
              >
                {group.category}
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-border flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-medium mb-4 uppercase tracking-widest">
            Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
            Career timeline
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8 pl-16">
            {timeline.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="relative">
                  {/* Icon dot */}
                  <div className="absolute -left-[42px] w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                    <Icon size={14} className="text-primary" />
                  </div>

                  <div className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors">
                    <div className="text-xs text-muted-foreground font-mono mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-lg font-bold mb-0.5">{item.title}</h3>
                    <div className="text-primary text-sm font-medium mb-3">
                      {item.org}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
