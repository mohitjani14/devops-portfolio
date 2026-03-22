import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Medium } from "@/components/ui/medium";
import { Github } from "@/components/ui/github";
import { Linkedin } from "@/components/ui/linkedin";
import { Mail } from "@/components/ui/mail";
import {
  Send,
  MessageCircle,
} from 'lucide-react'
import emailjs from '@emailjs/browser';

export const Route = createFileRoute('/contact')({
  component: Contact,
})

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@mohitjani14',
    href: 'https://github.com/mohitjani14',
    description: 'Code & open source',
    color: 'hover:border-white/30 hover:bg-white/5',
    iconColor: 'text-white',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'mohitjani',
    href: 'https://www.linkedin.com/in/mohitjani/',
    description: 'Professional network',
    color: 'hover:border-blue-400/30 hover:bg-blue-400/5',
    iconColor: 'text-blue-400',
  },
  {
    icon: Medium,
    label: 'Medium',
    handle: '@mohit_jani',
    href: 'https://medium.com/@mohit_jani',
    description: 'Projects & Hands-on',
    color: 'hover:border-foreground/30 hover:bg-foreground/5',
    iconColor: 'text-foreground',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'mohitt.jani@gmail.com',
    href: 'mailto:mohitt.jani@gmail.com',
    description: 'Direct message',
    color: 'hover:border-foreground/30 hover:bg-foreground/5',
    iconColor: 'text-foreground',
  },
]

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  // ✅ Email submit handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Save form reference BEFORE async call
    const form = e.currentTarget

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        form.reset()        // ✅ now safe
        setSubmitted(true)
      })
      .catch((error) => {
        console.error('Email error:', error)
        alert('Failed to send message')
      })
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center mx-auto mb-6 border border-primary/30">
            <MessageCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-4xl font-black tracking-tighter mb-3">
            Message Sent!
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Thanks for reaching out. I read every message and will get back to
            you as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 bg-gradient-brand text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-6 py-16 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground text-xs font-medium mb-4 uppercase tracking-widest">
          Get In Touch
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4">
          Let's <span className="text-gradient">work</span>
          <br />
          together.
        </h1>

        <p className="text-muted-foreground text-lg max-w-xl">
          Have a project in mind, want to collaborate, or just say hi?
          Drop me a message — I'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Contact form */}
        <div>
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>

            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Subject
              </label>

              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                placeholder="Tell me about your project or idea..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-brand text-white rounded-xl hover:opacity-90 transition-opacity font-semibold shadow-lg shadow-primary/25"
            >
              <Send size={16} />
              Send Message
            </button>

          </form>
        </div>

        {/* Social links */}
        <div>

          <h2 className="text-xl font-bold mb-6 text-muted-foreground uppercase tracking-widest text-sm">
            Find me online
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">

            {socials.map((social) => {
              const Icon = social.icon

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className={`group flex items-start gap-4 p-5 rounded-2xl border border-border bg-card transition-all duration-200 ${social.color}`}
                >

                  <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon size={18} className={social.iconColor} />
                  </div>

                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-foreground mb-0.5">
                      {social.label}
                    </div>

                    <div className="text-xs text-muted-foreground truncate mb-1">
                      {social.handle}
                    </div>

                    <div className="text-xs text-muted-foreground/70">
                      {social.description}
                    </div>
                  </div>

                </a>
              )
            })}

          </div>

          <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

              <span className="text-sm font-bold text-foreground">
                Available for new projects
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Currently open to freelance work, full-time roles, and
              interesting collaborations. Response time is typically under 24
              hours.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}