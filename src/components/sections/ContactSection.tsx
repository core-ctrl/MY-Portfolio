'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { usePortfolio } from '@/components/providers/PortfolioProvider'
import { INQUIRY_CATEGORIES, moderateProfessionalMessage } from '@/lib/moderation'
import { Github, Linkedin, Send, ArrowUpRight, Globe, Instagram, MessageSquare } from 'lucide-react'

export default function ContactSection() {
  const { profile } = usePortfolio()
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    category: INQUIRY_CATEGORIES[0] as string,
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [moderationWarning, setModerationWarning] = useState('')

  const handleFieldChange = (field: keyof typeof form, value: string) => {
    const next = { ...form, [field]: value }
    setForm(next)
    if (errorMsg) setErrorMsg('')

    if (field === 'name' || field === 'organization' || field === 'message') {
      const check = moderateProfessionalMessage(`${next.name} ${next.organization} ${next.message}`)
      setModerationWarning(check.allowed ? '' : check.reason || 'Please keep messages professional.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    if (
      profile.contact.email &&
      form.email.toLowerCase() === profile.contact.email.toLowerCase()
    ) {
      setErrorMsg('Please use your own email address.')
      return
    }

    const clientCheck = moderateProfessionalMessage(`${form.name} ${form.organization} ${form.message}`)
    if (!clientCheck.allowed) {
      setModerationWarning(clientCheck.reason || 'Please keep messages professional.')
      setErrorMsg(clientCheck.reason || 'Please keep messages professional.')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setStatus('sent')
        setForm({
          name: '',
          email: '',
          organization: '',
          category: INQUIRY_CATEGORIES[0],
          message: '',
        })
        setModerationWarning('')
      } else {
        setStatus('error')
        setErrorMsg(data?.error || 'Failed to send message.')
        setTimeout(() => setStatus('idle'), 3500)
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
      setTimeout(() => setStatus('idle'), 3500)
    }
  }

  const socials = [
    profile.contact.discord && {
      icon: MessageSquare,
      label: 'Discord',
      handle: 'Discord',
      href: profile.contact.discord,
    },
    profile.contact.instagram_personal && {
      icon: Instagram,
      label: 'Instagram',
      handle: '@its.harshi05',
      href: profile.contact.instagram_personal,
    },
    profile.contact.instagram_edit && {
      icon: Instagram,
      label: 'Instagram Edits',
      handle: '@editsz537',
      href: profile.contact.instagram_edit,
    },
    profile.contact.github && {
      icon: Github,
      label: 'GitHub',
      handle: profile.contact.github.replace(/^https?:\/\/(www\.)?github\.com\//, '@'),
      href: profile.contact.github,
    },
    profile.organization?.url && {
      icon: Globe,
      label: 'THE ORBIT',
      handle: 'theorbit.in',
      href: profile.organization.url,
    },
    profile.contact.linkedin && {
      icon: Linkedin,
      label: 'LinkedIn',
      handle: 'LinkedIn',
      href: profile.contact.linkedin,
    },
  ].filter(Boolean) as { icon: typeof Github; label: string; handle: string; href: string }[]

  const inputCls =
    'w-full bg-[var(--black)] border border-[var(--gold)]/15 px-4 py-3 text-xs font-mono text-[var(--cream)] placeholder-[var(--cream-muted)]/40 focus:outline-none focus:border-[var(--gold)]/60 transition-colors'

  return (
    <section
      id="contact"
      className="relative bg-[var(--bg-surface)] border-t border-[var(--gold)]/10 overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-24 md:py-28">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-[var(--gold)]" />
            <span className="text-[10px] font-mono tracking-[0.35em] text-[var(--gold)] uppercase">
              Contact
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
            GET IN TOUCH
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4 space-y-8">
            <p className="text-sm text-[var(--cream-muted)] leading-relaxed">
              Reach out on Discord, Instagram, or send a message here.
            </p>

            <div className="space-y-1">
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-2.5 border-b border-[var(--gold)]/10 hover:border-[var(--gold)]/35 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={13}
                      className="text-[var(--cream-muted)] group-hover:text-[var(--gold)] transition-colors"
                    />
                    <span className="text-xs font-mono text-[var(--cream-dim)] group-hover:text-[var(--cream)] transition-colors">
                      {handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={11}
                    className="text-[var(--cream-muted)] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="border border-[var(--gold)]/15 bg-[var(--black)]/60 p-7 md:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[9px] font-mono tracking-widest text-[var(--gold)]/70 uppercase mb-2">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono tracking-widest text-[var(--gold)]/70 uppercase mb-2">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@domain.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[9px] font-mono tracking-widest text-[var(--gold)]/70 uppercase mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => handleFieldChange('organization', e.target.value)}
                    placeholder="Optional"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono tracking-widest text-[var(--gold)]/70 uppercase mb-2">
                    Topic
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => handleFieldChange('category', e.target.value)}
                    className={inputCls}
                  >
                    {INQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0e0d0b] text-[#ede8de]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono tracking-widest text-[var(--gold)]/70 uppercase mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="What are we talking about?"
                  className={`${inputCls} resize-none`}
                />
              </div>

              {(moderationWarning || errorMsg) && (
                <div className="p-3 border border-red-500/35 bg-red-500/10 text-red-300 text-xs font-mono">
                  {moderationWarning || errorMsg}
                </div>
              )}

              {status === 'sent' && (
                <div className="p-3 border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 text-xs font-mono">
                  Message sent.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending' || Boolean(moderationWarning)}
                className="w-full py-4 bg-[var(--gold)] text-[var(--black)] text-xs font-mono font-bold tracking-[0.25em] uppercase flex items-center justify-center gap-3 hover:bg-[var(--gold-light)] transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Send size={13} />
                {status === 'sending'
                  ? 'SENDING...'
                  : status === 'sent'
                    ? 'SENT ✓'
                    : 'SEND MESSAGE'}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  )
}
