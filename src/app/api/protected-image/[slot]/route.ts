import { NextRequest, NextResponse } from 'next/server'
import { getProtectedMediaUrl } from '@/lib/portfolio-service'
import {
  attachForensicCookie,
  getOrCreateForensicSession,
  logSecurityEvent,
} from '@/lib/forensic-session'

export const dynamic = 'force-dynamic'

const ALLOWED_SLOT_PATTERN = /^[a-z0-9_-]{1,40}$/i

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slot: string }> }
) {
  const { slot } = await context.params
  if (!slot || !ALLOWED_SLOT_PATTERN.test(slot)) {
    return NextResponse.json({ error: 'Invalid media slot' }, { status: 400 })
  }

  const { session, cookieValue } = await getOrCreateForensicSession(req)

  // Block obvious cross-site hotlinking when Sec-Fetch-Site header is present
  const fetchSite = req.headers.get('sec-fetch-site')
  if (fetchSite && fetchSite === 'cross-site') {
    await logSecurityEvent({
      sessionId: session.sessionId,
      sessionCode: session.sessionCode,
      eventType: 'DOWNLOAD_ATTEMPT',
      req,
      details: { slot, reason: 'cross-site-fetch-blocked' },
    })
    return NextResponse.json({ error: 'Cross-site access denied' }, { status: 403 })
  }

  const sourceUrl = await getProtectedMediaUrl(slot)
  if (!sourceUrl) {
    return NextResponse.json({ error: 'Protected media not found' }, { status: 404 })
  }

  // Only allow HTTPS image origins
  let parsed: URL
  try {
    parsed = new URL(sourceUrl)
    if (parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Invalid media origin' }, { status: 500 })
    }
  } catch {
    return NextResponse.json({ error: 'Invalid media origin' }, { status: 500 })
  }

  const upstream = await fetch(parsed.toString(), {
    headers: { Accept: 'image/*' },
    cache: 'no-store',
  })

  if (!upstream.ok) {
    return NextResponse.json({ error: 'Unable to load media' }, { status: 502 })
  }

  const contentType = upstream.headers.get('content-type') || 'image/jpeg'
  if (!contentType.startsWith('image/')) {
    return NextResponse.json({ error: 'Unsupported media type' }, { status: 502 })
  }

  const buffer = await upstream.arrayBuffer()

  await logSecurityEvent({
    sessionId: session.sessionId,
    sessionCode: session.sessionCode,
    eventType: 'IMAGE_SERVED',
    req,
    details: { slot, bytes: buffer.byteLength },
  })

  const res = new NextResponse(buffer, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      Pragma: 'no-cache',
      Expires: '0',
      'Content-Disposition': 'inline',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-Forensic-Session-Code': session.sessionCode,
      'X-Forensic-Timestamp': new Date().toISOString(),
    },
  })

  attachForensicCookie(res, cookieValue)
  return res
}
