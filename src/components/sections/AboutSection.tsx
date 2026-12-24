'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import ProtectedPhoto from '@/components/ui/ProtectedPhoto'

export default function AboutSection() {
  const { profile } = usePortfolio()

  const links = [
    profile.organization?.url && {
      label: 'theorbit.in',
      href: profile.organization.url,
    },
    profile.contact.github && {
      label: 'github.com/core-ctrl',
      href: profile.contact.github,
    },
    profile.contact.discord && {
      label: 'Discord',
      href: profile.contact.discord,
    },
    profile.contact.instagram_personal && {
      label: '@its.harshi05',
      href: profile.contact.instagram_personal,
    },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <section
      id="about"
      className="relative bg-[var(--black)] border-t border-[var(--gold)]/10 py-24 md:py-32"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Protected Portrait */}
          <div className="lg:col-span-4 max-w-sm">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-[var(--gold)]/20 p-1.5 bg-[var(--bg-surface)]"
            >
              <ProtectedPhoto
                slot="portrait-primary"
                alt={profile.fullName}
                aspectClassName="aspect-[3/4]"
                objectPosition="top"
                showBadge
              />
            </motion.div>
          </div>

          {/* Editorial Manifesto — clean, direct, zero clutter */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <p className="text-[10px] font-mono tracking-[0.35em] text-[var(--cream-muted)] uppercase mb-8">
              Founder &amp; Solo Developer · THE ORBIT
            </p>

            <h2
              className="text-[var(--cream)] font-normal tracking-tight mb-12"
              style={{
                fontSize: 'clamp(28px, 4vw, 52px)',
                lineHeight: 1.18,
              }}
            >
              I&apos;m{' '}
              <a
                href={
                  profile.contact.linkedin ||
                  'https://www.linkedin.com/in/parupalli-saiharshitha-51087b325'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif italic text-[var(--cream)] border-b-2 border-[#f43f5e] pb-0.5 hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
              >
                {profile.fullName}
              </a>
              , founder of THE ORBIT. I&apos;d rather explore beyond one discipline and build
              things that are useful than limit myself to one way of creating.
            </h2>

            <p className="text-sm text-[var(--cream-muted)] leading-8 max-w-xl mb-12">
              Founder of{' '}
              <a
                href={profile.organization?.url || 'https://theorbit.in'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--cream)] underline decoration-[var(--gold)]/60 underline-offset-4 hover:text-[var(--gold)] hover:decoration-[var(--gold)] transition-colors"
              >
                THE ORBIT
              </a>{' '}
              — building software, exploring technology, and experimenting with ideas. Outside
              of development, I create{' '}
              <a
                href={profile.contact.instagram_edit || 'https://www.instagram.com/editsz537'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--cream)] underline decoration-[var(--gold)]/60 underline-offset-4 hover:text-[var(--gold)] hover:decoration-[var(--gold)] transition-colors"
              >
                short-form edits
              </a>
              , share{' '}
              <a
                href={profile.contact.instagram_personal || 'https://www.instagram.com/its.harshi05'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--cream)] underline decoration-[var(--gold)]/60 underline-offset-4 hover:text-[var(--gold)] hover:decoration-[var(--gold)] transition-colors"
              >
                content
              </a>
              , and compete in{' '}
              <a
                href="#powerlifting"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('powerlifting')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="text-[var(--cream)] underline decoration-[var(--gold)]/60 underline-offset-4 hover:text-[var(--gold)] hover:decoration-[var(--gold)] transition-colors"
              >
                powerlifting
              </a>
              . Different interests, one constant: creating and improving.
            </p>

            {/* Clean editorial underline links — Discord & personal Instagram instead of Orbit mail */}
            <div className="flex flex-wrap gap-8">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-mono text-[var(--cream-dim)] hover:text-[var(--gold)] border-b border-[var(--cream-muted)]/35 hover:border-[var(--gold)] pb-2 transition-colors"
                >
                  <span>{l.label}</span>
                  <ArrowUpRight
                    size={13}
                    className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
