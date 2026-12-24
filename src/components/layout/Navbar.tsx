'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import { useRouter } from 'next/navigation'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Creative', href: '#videos' },
  { label: 'Contact', href: '#contact' },
  { label: 'Journal', href: '/journal' },
]

export default function Navbar() {
  const { profile } = usePortfolio()
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    navLinks.forEach(({ href }) => {
      if (href.startsWith('#')) {
        const el = document.querySelector(href)
        if (el) obs.observe(el)
      }
    })
    return () => obs.disconnect()
  }, [])

  const goTo = (href: string) => {
    setMenuOpen(false)
    if (href.startsWith('/')) {
      router.push(href)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[500] px-6 md:px-10 py-5"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div
          className={`max-w-screen-xl mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'py-3 px-6 bg-[var(--black)]/90 backdrop-blur-sm border border-[var(--gold)]/15'
              : ''
          } rounded-full`}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-mono tracking-[0.3em] text-[var(--gold)] uppercase hover:opacity-70 transition-opacity"
          >
            {profile.monogram || 'SH'} / 2026
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, href }) => {
              const isSectionLink = href.startsWith('#')
              const isActive = isSectionLink && active === href.slice(1)
              return (
                <button
                  key={href}
                  onClick={() => goTo(href)}
                  className={`relative text-[11px] font-mono tracking-[0.2em] uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--gold)]'
                      : 'text-[var(--cream-muted)] hover:text-[var(--cream)]'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-[var(--gold)]"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 w-6"
            aria-label="Menu"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
              className="block w-full h-px bg-[var(--cream)]"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="block w-full h-px bg-[var(--cream)]"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
              className="block w-full h-px bg-[var(--cream)]"
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[499] bg-[var(--black)] flex flex-col justify-end px-8 pb-16"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => goTo(href)}
                  className="text-left text-5xl text-[var(--cream)] hover:text-[var(--gold)] transition-colors py-1"
                  style={{ fontFamily: 'var(--font-hero)' }}
                >
                  {label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
