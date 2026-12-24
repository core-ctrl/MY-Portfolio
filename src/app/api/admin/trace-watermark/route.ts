import crypto from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/mongodb'

export const dynamic = 'force-dynamic'

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_SECRET?.trim()
  if (!expected) return false
  const provided = req.headers.get('x-admin-secret')?.trim() || ''
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { sessionCode, sessionId } = await req.json()
    if (!sessionCode && !sessionId) {
      return NextResponse.json(
        { error: 'Provide sessionCode (e.g. SH-XXXX-XXXX) or sessionId' },
        { status: 400 }
      )
    }

    const db = await getDb()
    if (!db) {
      return NextResponse.json({ error: 'MongoDB not configured' }, { status: 503 })
    }

    const filter = sessionCode
      ? { sessionCode: String(sessionCode).trim().toUpperCase() }
      : { sessionId: String(sessionId).trim() }

    const session = await db.collection('viewer_sessions').findOne(filter)
    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    const events = await db
      .collection('security_events')
      .find({ sessionId: session.sessionId })
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray()

    const contacts = await db
      .collection('contact_submissions')
      .find({ sessionId: session.sessionId })
      .sort({ createdAt: -1 })
      .limit(20)
      .toArray()

    return NextResponse.json({
      session,
      securityEvents: events,
      contactSubmissions: contacts,
    })
  } catch {
    return NextResponse.json({ error: 'Lookup failed' }, { status: 500 })
  }
}
