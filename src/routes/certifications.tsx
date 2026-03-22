import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { X, ExternalLink, Shield, Calendar, Award } from 'lucide-react'

export const Route = createFileRoute('/certifications')({
    component: Certifications,
})

type Certification = {
    id: number
    title: string
    issuer: string
    year: string
    image: string
    badge: string
    verifyUrl?: string
    tags?: string[]
}

const certifications: Certification[] = [
    {
        id: 1,
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        year: '2025',
        image: '/aws-cloud-practitioner.jpg',
        badge: '/aws-badge.png',
        verifyUrl: 'https://www.credly.com/badges/4b3994d1-5d7b-4e0b-b645-e60e00416508/public_url',
        tags: ['AWS', 'Cloud', 'Infrastructure'],
    },
    {
        id: 2,
        title: 'Linux System Administration',
        issuer: 'Electromech Cloudtech',
        year: '2025',
        image: '/linux-cert.jpg',
        badge: '/linux-badge.png',
        verifyUrl: 'https://www.credly.com/badges/9a639f48-ebf3-4155-9ec6-929109cb3eb4/public_url',
        tags: ['Linux', 'System Administration'],
    },
]

const TAG_COLORS: Record<string, string> = {
    AWS: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Cloud: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    Infrastructure: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    Linux: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'System Administration': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
}

const defaultTagColor = 'bg-muted/40 text-muted-foreground border-border'

export default function Certifications() {
    const [lightbox, setLightbox] = useState<Certification | null>(null)

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightbox(null)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <div
            className="min-h-screen px-6 py-16 max-w-6xl mx-auto"
            style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
        >
            {/* ── Header ── */}
            <div className="mb-14">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-semibold mb-5 uppercase tracking-widest">
                    <Shield size={12} />
                    Professional Credentials
                </div>

                <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4">
                    My{' '}
                    <span className="text-gradient">Certifications</span>
                </h1>

                <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
                    Certifications validating my skills in cloud computing,
                    Linux administration, and DevOps technologies.
                </p>
            </div>

            {/* ── Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {certifications.map((cert) => (
                    <div
                        key={cert.id}
                        className="group rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                    >
                        {/* Certificate image — full height, no crop */}
                        <button
                            onClick={() => setLightbox(cert)}
                            className="w-full block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label={`View ${cert.title} certificate`}
                        >
                            <div className="relative overflow-hidden bg-muted/20">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                                    loading="lazy"
                                />
                                {/* Zoom hint on hover */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10">
                                    <span className="bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                                        View Full Screen
                                    </span>
                                </div>
                            </div>
                        </button>

                        {/* ── Card Body ── */}
                        <div className="p-5 space-y-4">

                            {/* Badge + Title row — badge never overlaps image */}
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-14 h-14 rounded-xl border border-border bg-background shadow-sm flex items-center justify-center overflow-hidden">
                                    <img
                                        src={cert.badge}
                                        alt={`${cert.title} badge`}
                                        className="w-10 h-10 object-contain"
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-base leading-snug">
                                        {cert.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-0.5">
                                        {cert.issuer}
                                    </p>
                                </div>
                            </div>

                            {/* Meta row */}
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={12} />
                                    Issued {cert.year}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Award size={12} />
                                    Verified
                                </span>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-border/60" />

                            {/* Tags */}
                            {cert.tags && cert.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {cert.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className={`px-2.5 py-1 text-xs rounded-full border font-medium ${TAG_COLORS[tag] ?? defaultTagColor}`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Verify link */}
                            {cert.verifyUrl && (
                                <a
                                    href={cert.verifyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline underline-offset-4"
                                >
                                    Verify Credential
                                    <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Lightbox — pure image, no text overlay ── */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
                    onClick={() => setLightbox(null)}
                >
                    <div
                        className="relative max-w-5xl w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={lightbox.image}
                            alt={lightbox.title}
                            className="w-full h-auto max-h-[92vh] object-contain rounded-xl shadow-2xl"
                        />

                        {/* Close button */}
                        <button
                            onClick={() => setLightbox(null)}
                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition"
                            aria-label="Close"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}