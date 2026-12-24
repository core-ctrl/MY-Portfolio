'use client'

import { motion } from 'framer-motion'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import { Github, Globe, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const { profile } = usePortfolio()
  const year = new Date().getFullYear()
  const marquee = `${profile.name.toUpperCase()} ✦ SOFTWARE ENGINEER ✦ AI/ML & SEARCH ✦ CYBERSECURITY ✦ ${
    profile.organization?.name ? `FOUNDER OF ${profile.organization.name.toUpperCase()} ✦ ` : ''
  }`

  const socialItems = [
    profile.contact.github && { icon: Github, href: profile.contact.github, label: 'GitHub' },
    profile.organization?.url && {
      icon: Globe,
      href: profile.organization.url,
      label: profile.organization.name || 'Organization',
    },
    profile.contact.linkedin && {
      icon: Linkedin,
      href: profile.contact.linkedin,
      label: 'LinkedIn',
    },
    profile.contact.email && {
      icon: Mail,
      href: `mailto:${profile.contact.email}`,
      label: 'Email',
    },
  ].filter(Boolean) as { icon: typeof Github; href: string; label: string }[]

  return (
    <footer className="relative border-t border-[var(--gold)]/15 bg-[var(--black)] overflow-hidden select-none">
      <div className="w-full overflow-hidden py-4 border-b border-[var(--gold)]/10">
        <div className="marquee-container">
          <div className="marquee-content gap-0">
            {Array.from({ length: 3 }).map((_, i) => (
              <span
                key={i}
                style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(42px, 8vw, 104px)' }}
                className="whitespace-nowrap text-[var(--cream)]/5 tracking-tight leading-none pr-8"
              >
                {marquee}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p
            style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1 }}
            className="text-[var(--cream)] tracking-tight uppercase"
          >
            {profile.fullName}
          </p>
          <p className="text-[10px] font-mono text-[var(--cream-muted)] tracking-[0.2em] uppercase mt-2">
            {profile.headline}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialItems.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ y: -3 }}
              className="w-10 h-10 border border-[var(--gold)]/20 flex items-center justify-center text-[var(--cream-muted)] hover:text-[var(--gold)] hover:border-[var(--gold)]/50 transition-all duration-200"
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>

        <p className="text-[9px] font-mono text-[var(--cream-muted)] tracking-widest uppercase">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  )
}
