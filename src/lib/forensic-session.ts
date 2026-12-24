import crypto from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { getDb } from './mongodb'

const COOKIE_NAME = 'sh_forensic_sid'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 days

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET?.trim() ||
    crypto.createHash('sha256').update(process.env.MONGODB_URI || 'dev-ephemeral-secret').digest('hex')
  )
}

export function signSessionToken(sessionId: string, sessionCode: string): string {
  const payload = `${sessionId}.${sessionCode}`
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url')
  return `${payload}.${sig}`
}

export function verifySessionToken(token: string | undefined): { sessionId: string; sessionCode: string } | null {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  const [sessionId, sessionCode, sig] = parts
  if (!sessionId || !sessionCode || !sig) return null

  const payload = `${sessionId}.${sessionCode}`
  const expected = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url')

  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  return { sessionId, sessionCode }
}

export function generateSessionCode(): string {
  const raw = crypto.randomBytes(4).toString('hex').toUpperCase()
  return `SH-${raw.slice(0, 4)}-${raw.slice(4, 8)}`
}

export function extractClientIp(req: NextRequest): {
  ip: string
  forwardedFor: string | null
  realIp: string | null
  cfConnectingIp: string | null
} {
  const cfConnectingIp = req.headers.get('cf-connecting-ip')
  const realIp = req.headers.get('x-real-ip')
  const forwardedFor = req.headers.get('x-forwarded-for')
  const firstForwarded = forwardedFor ? forwardedFor.split(',')[0].trim() : null
  const ip = cfConnectingIp || realIp || firstForwarded || 'unknown'
  return { ip, forwardedFor, realIp, cfConnectingIp }
}

export type ViewerSessionRecord = {
  sessionId: string
  sessionCode: string
  ip: string
  forwardedFor: string | null
  realIp: string | null
  cfConnectingIp: string | null
  userAgent: string
  acceptLanguage: string | null
  createdAt: Date
  lastSeenAt: Date
  expiresAt: Date
  mediaAccessCount: number
  lastPath?: string
}

export async function getOrCreateForensicSession(req: NextRequest): Promise<{
  session: ViewerSessionRecord
  isNew: boolean
  cookieValue: string
}> {
  const existingToken = req.cookies.get(COOKIE_NAME)?.value
  const verified = verifySessionToken(existingToken)
  const ipInfo = extractClientIp(req)
  const userAgent = req.headers.get('user-agent') || 'unknown'
  const acceptLanguage = req.headers.get('accept-language')
  const now = new Date()
  const db = await getDb().catch(() => null)

  if (verified) {
    const cookieValue = existingToken!
    if (db) {
      await db.collection<ViewerSessionRecord>('viewer_sessions').updateOne(
        { sessionId: verified.sessionId },
        {
          $set: {
            lastSeenAt: now,
            ip: ipInfo.ip,
            forwardedFor: ipInfo.forwardedFor,
            realIp: ipInfo.realIp,
            cfConnectingIp: ipInfo.cfConnectingIp,
            userAgent,
            lastPath: req.nextUrl.pathname,
          },
          $inc: { mediaAccessCount: 1 },
          $setOnInsert: {
            sessionId: verified.sessionId,
            sessionCode: verified.sessionCode,
            acceptLanguage,
            createdAt: now,
            expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
          },
        },
        { upsert: true }
      )
    }

    return {
      session: {
        sessionId: verified.sessionId,
        sessionCode: verified.sessionCode,
        ...ipInfo,
        userAgent,
        acceptLanguage,
        createdAt: now,
        lastSeenAt: now,
        expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
        mediaAccessCount: 1,
        lastPath: req.nextUrl.pathname,
      },
      isNew: false,
      cookieValue,
    }
  }

  const sessionId = crypto.randomUUID()
  const sessionCode = generateSessionCode()
  const cookieValue = signSessionToken(sessionId, sessionCode)
  const record: ViewerSessionRecord = {
    sessionId,
    sessionCode,
    ...ipInfo,
    userAgent,
    acceptLanguage,
    createdAt: now,
    lastSeenAt: now,
    expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
    mediaAccessCount: 1,
    lastPath: req.nextUrl.pathname,
  }

  if (db) {
    await db.collection<ViewerSessionRecord>('viewer_sessions').insertOne(record).catch(() => {})
  }

  return { session: record, isNew: true, cookieValue }
}

export function attachForensicCookie(res: NextResponse, cookieValue: string): void {
  res.cookies.set(COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  })
}

export async function logSecurityEvent(params: {
  sessionId: string
  sessionCode: string
  eventType:
    | 'SCREENSHOT_ATTEMPT'
    | 'PRINT_ATTEMPT'
    | 'CONTEXT_MENU'
    | 'DOWNLOAD_ATTEMPT'
    | 'DEVTOOLS_SHORTCUT'
    | 'TAB_BLUR_PROTECT'
    | 'IMAGE_SERVED'
    | 'CONTACT_BLOCKED'
    | 'CONTACT_ACCEPTED'
  req: NextRequest
  details?: Record<string, unknown>
}): Promise<void> {
  const db = await getDb().catch(() => null)
  if (!db) return

  const ipInfo = extractClientIp(params.req)
  await db
    .collection('security_events')
    .insertOne({
      sessionId: params.sessionId,
      sessionCode: params.sessionCode,
      eventType: params.eventType,
      ip: ipInfo.ip,
      forwardedFor: ipInfo.forwardedFor,
      userAgent: params.req.headers.get('user-agent') || 'unknown',
      referer: params.req.headers.get('referer') || null,
      details: params.details || {},
      createdAt: new Date(),
    })
    .catch(() => {})
}
