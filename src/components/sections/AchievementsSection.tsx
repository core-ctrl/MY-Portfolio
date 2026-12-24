'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import { Trophy, ChevronLeft, ChevronRight } from 'lucide-react'

export default function AchievementsSection() {
  const { profile } = usePortfolio()
  const [idx, setIdx] = useState(0)
  const item = profile.achievements?.[0]
  if (!item) return null

  const medals = item.medals || []

  return (
    <section
      id="powerlifting"
      className="relative py-20 px-6 md:px-10 bg-[var(--black)] border-t border-[var(--gold)]/10"
    >
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-px bg-[var(--gold)]" />
            <span className="text-[10px] font-mono tracking-[0.35em] text-[var(--gold)] uppercase">
              Outside Code · Powerlifting
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-hero)',
              fontSize: 'clamp(36px, 5vw, 64px)',
              lineHeight: 0.94,
            }}
            className="text-[var(--cream)]"
          >
            {item.title}
          </h2>

          <p className="text-xs font-mono text-[var(--gold)]/80 uppercase tracking-widest">
            {item.subtitle} · {item.date}
          </p>

          <p className="text-sm text-[var(--cream-muted)] leading-7 max-w-lg">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {medals.map((m) => (
              <span
                key={m.lift}
                className="inline-flex items-center gap-1.5 text-[9px] font-mono px-3 py-1.5 border border-[var(--gold)]/20 text-[var(--cream-dim)] uppercase"
              >
                <Trophy size={10} className="text-[var(--gold)]" />
                {m.lift}
              </span>
            ))}
          </div>
        </div>

        {medals.length > 0 && (
          <div className="md:col-span-5 max-w-xs md:ml-auto w-full">
            <div className="relative aspect-square overflow-hidden border border-[var(--gold)]/20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={idx}
                  src={medals[idx].photo}
                  alt={medals[idx].lift}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <button
                onClick={() => setIdx((i) => (i - 1 + medals.length) % medals.length)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-[var(--black)]/75 border border-[var(--gold)]/25 flex items-center justify-center text-[var(--cream-dim)] hover:text-[var(--gold)]"
              >
                <ChevronLeft size={13} />
              </button>
              <button
                onClick={() => setIdx((i) => (i + 1) % medals.length)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-[var(--black)]/75 border border-[var(--gold)]/25 flex items-center justify-center text-[var(--cream-dim)] hover:text-[var(--gold)]"
              >
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
