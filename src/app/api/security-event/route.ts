import { NextRequest, NextResponse } from 'next/server'
import {
  attachForensicCookie,
  getOrCreateForensicSession,
  logSecurityEvent,
} from '@/lib/forensic-session'

export const dynamic = 'force-dynamic'

const ALLOWED_EVENTS = new Set([
  'SCREENSHOT_ATTEMPT',
  'PRINT_ATTEMPT',
  'CONTEXT_MENU',
  'DOWNLOAD_ATTEMPT',
  'DEVTOOLS_SHORTCUT',
  'TAB_BLUR_PROTECT',
] as const)

type AllowedEvent =
  | 'SCREENSHOT_ATTEMPT'
  | 'PRINT_ATTEMPT'
  | 'CONTEXT_MENU'
  | 'DOWNLOAD_ATTEMPT'
  | 'DEVTOOLS_SHORTCUT'
  | 'TAB_BLUR_PROTECT'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const eventType = typeof body?.eventType === 'string' ? body.eventType : ''
    if (!ALLOWED_EVENTS.has(eventType as AllowedEvent)) {
      return NextResponse.json({ error: 'Invalid event type' }, { status: 400 })
    }

    const { session, cookieValue } = await getOrCreateForensicSession(req)

    await logSecurityEvent({
      sessionId: session.sessionId,
      sessionCode: session.sessionCode,
      eventType: eventType as AllowedEvent,
      req,
      details: {
        slot: typeof body?.slot === 'string' ? body.slot.slice(0, 40) : undefined,
        key: typeof body?.key === 'string' ? body.key.slice(0, 40) : undefined,
        path: typeof body?.path === 'string' ? body.path.slice(0, 120) : undefined,
      },
    })

    const res = NextResponse.json(
      { ok: true, sessionCode: session.sessionCode },
      { status: 200 }
    )
    attachForensicCookie(res, cookieValue)
    return res
  } catch {
    return NextResponse.json({ error: 'Failed to log event' }, { status: 500 })
  }
}
