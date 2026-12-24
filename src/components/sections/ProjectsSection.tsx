'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import type { Project } from '@/lib/types'
import { ArrowUpRight, X, Github, ExternalLink, Info, Mail, BookOpen } from 'lucide-react'

function StatusPill({ status }: { status: Project['status'] }) {
  const isLive = status === 'Live'
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[9px] font-mono px-2 py-0.5 uppercase tracking-widest border ${
        isLive
          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/35'
          : 'bg-amber-500/10 text-amber-300 border-amber-500/35'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isLive ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      {status}
    </span>
  )
}

function ProjectTreeNode({
  project,
  onSelect,
  index,
}: {
  project: Project
  onSelect: () => void
  index: number
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group relative border border-[var(--gold)]/15 bg-[var(--black)] hover:border-[var(--gold)]/45 transition-colors flex flex-col p-6"
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ background: project.color || 'var(--gold)' }}
      />

      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <StatusPill status={project.status} />
          {project.license && (
            <span className="text-[8px] font-mono text-[var(--cream-muted)] uppercase tracking-wider">
              {project.license}
            </span>
          )}
        </div>
        <button
          onClick={onSelect}
          aria-label={`Details for ${project.title}`}
          className="text-[var(--cream-muted)] group-hover:text-[var(--gold)] transition-colors"
        >
          <ArrowUpRight size={15} />
        </button>
      </div>

      <button onClick={onSelect} className="text-left flex-1 mb-5">
        <h3
          style={{
            fontFamily: 'var(--font-hero)',
            fontSize: 'clamp(26px, 2.8vw, 38px)',
            lineHeight: 0.96,
          }}
          className="text-[var(--cream)] group-hover:text-[var(--gold)] transition-colors mb-2"
        >
          {project.title}
        </h3>
        <p className="text-xs text-[var(--cream-muted)] leading-relaxed line-clamp-2">
          {project.subtitle}
        </p>
      </button>

      {/* Compact stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.slice(0, 5).map((t) => (
          <span
            key={t}
            className="text-[8px] font-mono px-2 py-0.5 border border-[var(--gold)]/15 text-[var(--cream-dim)] uppercase tracking-wider"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 pt-3 border-t border-[var(--gold)]/10 text-[10px] font-mono uppercase tracking-widest">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
          >
            <ExternalLink size={11} /> Live
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--cream-dim)] hover:text-[var(--cream)] transition-colors"
          >
            <Github size={11} /> Code
          </a>
        )}
        <button
          onClick={onSelect}
          className="ml-auto text-[var(--cream-muted)] hover:text-[var(--gold)] transition-colors"
        >
          Quick Bits
        </button>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  // Lock background page scroll (both native and Lenis) while modal is open
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent="true"
      className="fixed inset-0 z-[600] flex items-center justify-center p-4 md:p-8 overscroll-none"
      onClick={onClose}
    >
      <div
        className="absolute inset-0 bg-[var(--black)]/90 backdrop-blur-md"
        onWheel={(e) => e.preventDefault()}
        onTouchMove={(e) => e.preventDefault()}
      />
      <motion.div
        initial={{ scale: 0.96, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        data-lenis-prevent="true"
        className="relative bg-[var(--bg-surface)] border border-[var(--gold)]/25 max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden z-10"
      >
        <div className="h-0.5 w-full shrink-0" style={{ background: project.color || 'var(--gold)' }} />

        {/* Fixed modal header bar */}
        <div className="shrink-0 flex items-center justify-between px-7 md:px-9 pt-6 pb-4 border-b border-[var(--gold)]/10">
          <div className="flex flex-wrap items-center gap-2 pr-4">
            <span className="text-[9px] font-mono tracking-[0.28em] text-[var(--gold)] uppercase font-bold">
              Quick Bits
            </span>
            <span className="text-[var(--gold)]/30">·</span>
            <StatusPill status={project.status} />
            <span className="text-[9px] font-mono text-[var(--cream-muted)] uppercase tracking-widest border border-[var(--gold)]/20 px-2 py-0.5">
              {project.affiliation}
            </span>
            {project.license && (
              <span className="text-[9px] font-mono text-[var(--cream-muted)] uppercase tracking-wider">
                {project.license}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close Quick Bits"
            className="text-[var(--cream-muted)] hover:text-[var(--cream)] shrink-0 p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body — isolated from background scroll */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-7 md:px-9 py-6 space-y-6"
          data-lenis-prevent="true"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-hero)',
                fontSize: 'clamp(34px, 5vw, 56px)',
                lineHeight: 0.92,
              }}
              className="text-[var(--cream)] mb-3"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[var(--cream-dim)] leading-7">{project.description}</p>
          </div>

          {project.benchmark && (
            <div className="border border-cyan-500/25 bg-cyan-500/5 p-4">
              <p className="text-[9px] font-mono tracking-widest text-cyan-300 uppercase mb-2.5">
                {project.benchmark.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.benchmark.metrics.map((m) => (
                  <span
                    key={m}
                    className="text-[10px] font-mono px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.honestyNote && (
            <div className="flex items-start gap-2.5 text-xs font-mono text-amber-200/85 bg-amber-500/10 border border-amber-500/25 p-4 leading-relaxed">
              <Info size={14} className="shrink-0 mt-0.5 text-amber-400" />
              <span>{project.honestyNote}</span>
            </div>
          )}

          <div className="border border-[var(--gold)]/15 bg-[var(--black)]/50 p-5 space-y-3">
            <p className="text-[9px] font-mono tracking-[0.25em] text-[var(--gold)] uppercase">
              Under The Hood
            </p>
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-3 text-xs text-[var(--cream-dim)] leading-relaxed">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: project.color || 'var(--gold)' }}
                />
                <span>{h}</span>
              </div>
            ))}
          </div>

          <div>
            <p className="text-[9px] font-mono tracking-[0.25em] text-[var(--cream-muted)] uppercase mb-2.5">
              Stack Used
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[9px] font-mono px-2.5 py-1 border border-[var(--gold)]/20 text-[var(--cream-dim)] uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed footer action bar */}
        <div className="shrink-0 px-7 md:px-9 py-4 border-t border-[var(--gold)]/10 bg-[var(--black)]/40 flex flex-wrap items-center gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--gold)] text-[var(--black)] text-[10px] font-mono font-bold hover:bg-[var(--gold-light)] transition-colors uppercase tracking-widest"
            >
              <ExternalLink size={12} /> Live Site
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--gold)]/30 text-[10px] font-mono text-[var(--cream)] hover:border-[var(--gold)] transition-colors uppercase tracking-widest"
            >
              <Github size={12} /> GitHub
            </a>
          )}
          {project.links.article && (
            <a
              href={project.links.article}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-cyan-500/35 bg-cyan-500/10 text-[10px] font-mono text-cyan-300 hover:bg-cyan-500/20 transition-colors uppercase tracking-widest"
            >
              <BookOpen size={12} /> Full Article
            </a>
          )}
          {project.links.contact && (
            <a
              href={`mailto:${project.links.contact}`}
              className="inline-flex items-center gap-2 px-3 py-2.5 text-[10px] font-mono text-[var(--cream-muted)] hover:text-[var(--cream)] transition-colors ml-auto"
            >
              <Mail size={12} /> {project.links.contact}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const { projects, profile } = usePortfolio()
  const [active, setActive] = useState<Project | null>(null)

  // Separate the main THE ORBIT hub from its linked child products
  const orbitChildren = projects.filter(
    (p) => p.group === 'orbit' && p.id !== 'orbit-welcome'
  )
  const independentProjects = projects.filter((p) => p.group === 'independent')
  const orbitHub = projects.find((p) => p.id === 'orbit-welcome')

  return (
    <section
      id="projects"
      className="relative py-24 md:py-28 px-6 md:px-10 bg-[var(--bg-surface)] border-t border-[var(--gold)]/10"
    >
      <div className="max-w-screen-xl mx-auto">
        {/* Minimal header */}
        <div className="flex items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-[var(--gold)]" />
              <span className="text-[10px] font-mono tracking-[0.35em] text-[var(--gold)] uppercase">
                Selected Work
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
              PROJECTS
            </h2>
          </div>
        </div>

        {/* ── THE ORBIT: Flagship Main Card + Connected Linked Tree ── */}
        <div className="mb-20">
          {/* Root Node Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative border border-[var(--gold)]/45 bg-[var(--black)] p-7 md:p-10"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--gold)]" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <StatusPill status="Live" />
                  <span className="text-[9px] font-mono px-2.5 py-0.5 border border-[var(--gold)]/30 text-[var(--gold)] uppercase tracking-widest">
                    Founder &amp; Solo Developer
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-hero)',
                    fontSize: 'clamp(44px, 7vw, 88px)',
                    lineHeight: 0.88,
                  }}
                  className="text-[var(--cream)] mb-3"
                >
                  {profile.organization?.name || 'THE ORBIT'}
                </h3>

                <p className="text-sm text-[var(--cream-dim)] leading-relaxed max-w-xl">
                  {profile.organization?.description ||
                    'An independent software ecosystem built around running your own tools, keeping infrastructure inspectable, and keeping humans in control.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={profile.organization?.url || 'https://theorbit.in'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--gold)] text-[var(--black)] text-[10px] font-mono font-bold hover:bg-[var(--gold-light)] transition-colors uppercase tracking-widest"
                >
                  <ExternalLink size={12} /> theorbit.in
                </a>
                <a
                  href={profile.organization?.githubOrg || 'https://github.com/TheOrbit-Org'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--gold)]/30 text-[10px] font-mono text-[var(--cream)] hover:border-[var(--gold)] transition-colors uppercase tracking-widest"
                >
                  <Github size={12} /> GitHub Org
                </a>
                {orbitHub?.links.github && (
                  <button
                    onClick={() => setActive(orbitHub)}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-[10px] font-mono text-[var(--cream-muted)] hover:text-[var(--cream)] transition-colors uppercase tracking-widest"
                  >
                    Hub Repo <ArrowUpRight size={12} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Visual Linked Tree Connectors (Desktop) */}
          <div className="relative hidden md:block h-10" aria-hidden="true">
            {/* Vertical trunk from THE ORBIT card */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-5 bg-[var(--gold)]/45" />
            <div className="absolute left-1/2 -translate-x-1/2 top-5 w-2 h-2 -mt-1 rounded-full bg-[var(--gold)]" />
            {/* Horizontal branch bar */}
            <div className="absolute top-5 left-[12.5%] right-[12.5%] h-px bg-[var(--gold)]/35" />
            {/* Vertical drops to 4 child nodes */}
            <div className="absolute top-5 left-[12.5%] w-px h-5 bg-[var(--gold)]/35" />
            <div className="absolute top-5 left-[37.5%] w-px h-5 bg-[var(--gold)]/35" />
            <div className="absolute top-5 left-[62.5%] w-px h-5 bg-[var(--gold)]/35" />
            <div className="absolute top-5 left-[87.5%] w-px h-5 bg-[var(--gold)]/35" />
          </div>

          {/* Mobile left-trunk connector list / Desktop 4-column linked grid */}
          <div className="relative md:pl-0 pl-5 mt-4 md:mt-0 border-l md:border-l-0 border-[var(--gold)]/30 space-y-4 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4">
            {orbitChildren.map((p, i) => (
              <div key={p.id} className="relative">
                {/* Mobile branch tick */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-5 top-8 w-5 h-px bg-[var(--gold)]/35"
                />
                <ProjectTreeNode project={p} index={i} onSelect={() => setActive(p)} />
              </div>
            ))}
          </div>
        </div>

        {/* ── INDEPENDENT PROJECT (CLEARLY SEPARATED FROM THE ORBIT) ── */}
        {independentProjects.length > 0 && (
          <div className="pt-12 border-t border-[var(--gold)]/10">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[10px] font-mono tracking-[0.3em] text-amber-400 uppercase">
                Independent · KL University
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {independentProjects.map((p, i) => (
                <ProjectTreeNode key={p.id} project={p} index={i} onSelect={() => setActive(p)} />
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
