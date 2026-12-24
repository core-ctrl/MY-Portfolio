'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { usePortfolio } from '@/components/providers/PortfolioProvider'

export default function SkillsSection() {
  const { profile } = usePortfolio()
  const [hovered, setHovered] = useState<string | null>(null)
  const all = profile.allSkills
  const row1 = all.slice(0, Math.ceil(all.length / 2))
  const row2 = all.slice(Math.ceil(all.length / 2))

  return (
    <section
      id="skills"
      className="relative py-24 md:py-28 bg-[var(--black)] border-t border-[var(--gold)]/10 overflow-hidden"
    >
      {/* Marquee ticker rows */}
      {all.length > 0 && (
        <div className="w-full border-t border-b border-[var(--gold)]/10 py-3.5 mb-20 select-none overflow-hidden bg-[var(--bg-surface)]/40">
          <div className="marquee-container mb-2.5">
            <div className="marquee-content gap-10 flex items-center pr-10">
              {[...row1, ...row1].map((s, i) => (
                <span
                  key={i}
                  className="text-[11px] font-mono tracking-[0.22em] text-[var(--cream-dim)] uppercase whitespace-nowrap flex items-center gap-3"
                >
                  {s} <span className="text-[var(--gold)]">✦</span>
                </span>
              ))}
            </div>
          </div>
          <div className="marquee-container">
            <div className="marquee-content marquee-reverse gap-10 flex items-center pr-10">
              {[...row2, ...row2].map((s, i) => (
                <span
                  key={i}
                  className="text-[11px] font-mono tracking-[0.22em] text-[var(--cream-muted)] uppercase whitespace-nowrap flex items-center gap-3"
                >
                  {s} <span className="text-[var(--gold)]/45">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        {/* Header + AWS Cloud Practitioner badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-[var(--gold)]" />
              <span className="text-[10px] font-mono tracking-[0.35em] text-[var(--gold)] uppercase">
                System Core
              </span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-hero)',
                fontSize: 'clamp(48px, 8.5vw, 118px)',
                lineHeight: 0.9,
              }}
              className="text-[var(--cream)]"
            >
              TECH STACK
            </h2>
          </div>

          {profile.certifications && profile.certifications.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {profile.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="inline-flex items-center gap-3 border border-[var(--gold)]/35 bg-[var(--bg-surface)] px-4 py-3"
                >
                  <Award size={16} className="text-[var(--gold)] shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono text-[var(--cream)] uppercase tracking-wider font-bold">
                      {cert.title}
                    </p>
                    <p className="text-[9px] font-mono text-[var(--gold)] uppercase tracking-widest">
                      {cert.issuer} · {cert.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Restored original [ MATRIX_V2 ] interactive hover-to-illuminate typography wall */}
        {all.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-[var(--gold)]/10 p-8 md:p-14 mb-16 relative overflow-hidden"
          >
            <div className="absolute top-4 left-4 text-[9px] font-mono text-[var(--gold)]/40 tracking-widest">
              [ MATRIX_V2 ]
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-4 justify-center items-center py-4">
              {all.map((skill) => (
                <motion.span
                  key={skill}
                  onMouseEnter={() => setHovered(skill)}
                  onMouseLeave={() => setHovered(null)}
                  animate={{
                    color: hovered === skill ? 'var(--gold)' : 'rgba(200,186,160,0.28)',
                    scale: hovered === skill ? 1.12 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="cursor-default select-none uppercase"
                  style={{
                    fontFamily: 'var(--font-hero)',
                    fontSize: 'clamp(22px, 3.4vw, 46px)',
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <p className="text-center mt-8 text-[8px] font-mono text-[var(--cream-muted)]/45 tracking-widest uppercase animate-pulse">
              Hover to illuminate
            </p>
          </motion.div>
        )}

        {/* Restored original vertical dot-bullet category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.skillCategories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border border-[var(--gold)]/15 bg-[var(--bg-surface)] p-6 hover:border-[var(--gold)]/45 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: cat.color }} />
                <span className="text-[9px] font-mono tracking-widest text-[var(--cream-muted)] uppercase">
                  {cat.label}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {cat.items.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 text-[11px] font-mono text-[var(--cream-dim)] hover:text-[var(--cream)] transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-current opacity-40 shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
