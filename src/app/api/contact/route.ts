import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { INQUIRY_CATEGORIES, moderateProfessionalMessage } from '@/lib/moderation'
import {
  attachForensicCookie,
  extractClientIp,
  getOrCreateForensicSession,
  logSecurityEvent,
} from '@/lib/forensic-session'
import { getDb } from '@/lib/mongodb'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const category = typeof body?.category === 'string' ? body.category.trim() : ''
    const organization = typeof body?.organization === 'string' ? body.organization.trim() : ''
    const message = typeof body?.message === 'string' ? body.message.trim() : ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please complete your name, email, and message.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address format.' }, { status: 400 })
    }

    if (name.length > 100 || organization.length > 120 || message.length > 4000) {
      return NextResponse.json({ error: 'Message exceeds maximum allowed length.' }, { status: 400 })
    }

    const selectedCategory = INQUIRY_CATEGORIES.includes(
      category as (typeof INQUIRY_CATEGORIES)[number]
    )
      ? category
      : INQUIRY_CATEGORIES[0]

    const { session, cookieValue } = await getOrCreateForensicSession(req)
    const ipInfo = extractClientIp(req)

    // Strict server-side moderation across name, organization, and message
    const combinedText = `${name} ${organization} ${message}`
    const moderation = moderateProfessionalMessage(combinedText)

    if (!moderation.allowed) {
      await logSecurityEvent({
        sessionId: session.sessionId,
        sessionCode: session.sessionCode,
        eventType: 'CONTACT_BLOCKED',
        req,
        details: {
          category: moderation.category,
          senderEmail: email,
          senderName: name.slice(0, 60),
        },
      })

      const blockedRes = NextResponse.json(
        {
          error:
            moderation.reason ||
            'Only professional inquiries are permitted. Please revise your message.',
          code: 'MODERATION_BLOCKED',
          moderationCategory: moderation.category,
        },
        { status: 422 }
      )
      attachForensicCookie(blockedRes, cookieValue)
      return blockedRes
    }

    // Store accepted professional inquiry in MongoDB
    const db = await getDb().catch(() => null)
    if (db) {
      await db.collection('contact_submissions').insertOne({
        name,
        email,
        organization: organization || null,
        category: selectedCategory,
        message,
        sessionId: session.sessionId,
        sessionCode: session.sessionCode,
        ip: ipInfo.ip,
        forwardedFor: ipInfo.forwardedFor,
        userAgent: req.headers.get('user-agent') || 'unknown',
        createdAt: new Date(),
      })
    }

    await logSecurityEvent({
      sessionId: session.sessionId,
      sessionCode: session.sessionCode,
      eventType: 'CONTACT_ACCEPTED',
      req,
      details: { category: selectedCategory, senderEmail: email },
    })

    // Optional email notification via Resend (never fails the DB-stored inquiry)
    let emailSent = false
    const resendKey = process.env.RESEND_API_KEY?.trim()
    if (resendKey && !resendKey.startsWith('re_xxx')) {
      try {
        const resend = new Resend(resendKey)
        const { error } = await resend.emails.send({
          from: process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev',
          to: process.env.CONTACT_TO_EMAIL || email,
          subject: `[Portfolio · ${selectedCategory}] ${name}`,
          text: [
            `Category: ${selectedCategory}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Organization: ${organization || 'N/A'}`,
            `Session Code: ${session.sessionCode}`,
            `IP: ${ipInfo.ip}`,
            '',
            'Message:',
            message,
          ].join('\n'),
        })
        emailSent = !error
      } catch {
        emailSent = false
      }
    }

    const res = NextResponse.json(
      { ok: true, stored: Boolean(db), emailSent, sessionCode: session.sessionCode },
      { status: 200 }
    )
    attachForensicCookie(res, cookieValue)
    return res
  } catch {
    return NextResponse.json({ error: 'Failed to process inquiry.' }, { status: 500 })
  }
}
