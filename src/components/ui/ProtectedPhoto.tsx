'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { ShieldCheck } from 'lucide-react'

type ProtectedPhotoProps = {
  slot: string
  alt: string
  className?: string
  showBadge?: boolean
  aspectClassName?: string
  objectPosition?: 'center' | 'top'
}

// Encodes the session code redundantly into pixel LSBs (blue channel) so even
// partial crops retain forensic attribution if extracted programmatically.
function embedStegoWatermark(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  code: string
) {
  try {
    const imgData = ctx.getImageData(0, 0, width, height)
    const data = imgData.data
    const payload = `|SHWM:${code}|`
    const bits: number[] = []
    for (let i = 0; i < payload.length; i++) {
      const charCode = payload.charCodeAt(i)
      for (let b = 7; b >= 0; b--) {
        bits.push((charCode >> b) & 1)
      }
    }
    if (bits.length === 0) return

    const totalPixels = width * height
    const step = Math.max(1, Math.floor(totalPixels / Math.max(bits.length * 8, 1)))
    let bitIdx = 0
    for (let p = 0; p < totalPixels; p += step) {
      const blueIdx = p * 4 + 2
      if (blueIdx >= data.length) break
      data[blueIdx] = (data[blueIdx] & 0xfe) | bits[bitIdx % bits.length]
      bitIdx++
    }
    ctx.putImageData(imgData, 0, 0)
  } catch {
    // Ignore canvas read restrictions if any browser policy interferes
  }
}

// Draws a faint, camera-resilient tiled forensic pattern with the unique
// session code so off-screen photos / phone recordings remain traceable.
function drawForensicOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  code: string
) {
  const shortStamp = new Date().toISOString().slice(0, 10)
  const label = `${code} · ${shortStamp}`

  ctx.save()
  ctx.translate(width / 2, height / 2)
  ctx.rotate((-26 * Math.PI) / 180)

  const fontSize = Math.max(11, Math.floor(Math.min(width, height) * 0.032))
  ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const xStep = Math.max(150, fontSize * 14)
  const yStep = Math.max(85, fontSize * 6.5)

  for (let y = -height * 1.1; y <= height * 1.1; y += yStep) {
    for (let x = -width * 1.1; x <= width * 1.1; x += xStep) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.055)'
      ctx.fillText(label, x, y)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.045)'
      ctx.fillText(label, x + 1, y + 1)
    }
  }
  ctx.restore()
}

export default function ProtectedPhoto({
  slot,
  alt,
  className = '',
  showBadge = true,
  aspectClassName = 'aspect-[3/4]',
  objectPosition = 'top',
}: ProtectedPhotoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const shieldRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const [sessionCode, setSessionCode] = useState<string>('')
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const lastLogRef = useRef<number>(0)
  const unshieldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const reportEvent = useCallback(
    (eventType: string, key?: string) => {
      const now = Date.now()
      if (now - lastLogRef.current < 1500) return
      lastLogRef.current = now
      fetch('/api/security-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          slot,
          key,
          path: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
        keepalive: true,
      }).catch(() => {})
    },
    [slot]
  )

  // Synchronous DOM mutation — zero CSS transition gap, zero React render lag.
  const engageShieldNow = useCallback(() => {
    if (unshieldTimerRef.current) {
      clearTimeout(unshieldTimerRef.current)
      unshieldTimerRef.current = null
    }
    const canvas = canvasRef.current
    const shield = shieldRef.current
    const badge = badgeRef.current
    if (canvas) {
      canvas.style.transition = 'none'
      canvas.style.visibility = 'hidden'
      canvas.style.opacity = '0'
      canvas.style.filter = 'blur(40px)'
    }
    if (badge) {
      badge.style.display = 'none'
    }
    if (shield) {
      shield.style.display = 'flex'
    }
  }, [])

  const releaseShield = useCallback(() => {
    if (document.hidden || !document.hasFocus()) return
    const canvas = canvasRef.current
    const shield = shieldRef.current
    const badge = badgeRef.current
    if (shield) {
      shield.style.display = 'none'
    }
    if (badge) {
      badge.style.display = 'flex'
    }
    if (canvas) {
      canvas.style.transition = 'opacity 120ms ease-out'
      canvas.style.visibility = 'visible'
      canvas.style.filter = 'none'
      canvas.style.opacity = '1'
    }
  }, [])

  const engageTemporarily = useCallback(
    (ms = 1400) => {
      engageShieldNow()
      unshieldTimerRef.current = setTimeout(() => {
        releaseShield()
      }, ms)
    },
    [engageShieldNow, releaseShield]
  )

  useEffect(() => {
    let cancelled = false
    let objectUrl: string | null = null

    async function loadProtected() {
      try {
        const res = await fetch(`/api/protected-image/${encodeURIComponent(slot)}`, {
          cache: 'no-store',
          credentials: 'same-origin',
        })
        if (!res.ok) throw new Error('Image fetch failed')

        const code = res.headers.get('X-Forensic-Session-Code') || 'SH-ANON'
        const blob = await res.blob()
        if (cancelled) return

        objectUrl = URL.createObjectURL(blob)
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (cancelled || !canvasRef.current) {
            if (objectUrl) URL.revokeObjectURL(objectUrl)
            return
          }
          const canvas = canvasRef.current
          const targetW = 720
          const targetH = Math.round(targetW * (4 / 3))
          canvas.width = targetW
          canvas.height = targetH

          const ctx = canvas.getContext('2d', { willReadFrequently: true })
          if (!ctx) return

          const imgRatio = img.width / img.height
          const targetRatio = targetW / targetH
          let sx = 0
          let sy = 0
          let sWidth = img.width
          let sHeight = img.height

          if (imgRatio > targetRatio) {
            sWidth = img.height * targetRatio
            sx = (img.width - sWidth) / 2
          } else {
            sHeight = img.width / targetRatio
            sy =
              objectPosition === 'top'
                ? Math.max(0, (img.height - sHeight) * 0.15)
                : (img.height - sHeight) / 2
          }

          ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, targetW, targetH)
          embedStegoWatermark(ctx, targetW, targetH, code)
          drawForensicOverlay(ctx, targetW, targetH, code)

          setSessionCode(code)
          setLoaded(true)
          if (document.hidden || !document.hasFocus()) {
            engageShieldNow()
          } else {
            releaseShield()
          }
          if (objectUrl) {
            URL.revokeObjectURL(objectUrl)
            objectUrl = null
          }
        }
        img.onerror = () => {
          if (!cancelled) setError(true)
        }
        img.src = objectUrl
      } catch {
        if (!cancelled) setError(true)
      }
    }

    loadProtected()
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      if (unshieldTimerRef.current) clearTimeout(unshieldTimerRef.current)
    }
  }, [slot, objectPosition, engageShieldNow, releaseShield])

  useEffect(() => {
    const onBlur = () => {
      engageShieldNow()
      reportEvent('TAB_BLUR_PROTECT')
    }
    const onFocus = () => releaseShield()
    const onVisibility = () => {
      if (document.hidden) {
        engageShieldNow()
        reportEvent('TAB_BLUR_PROTECT')
      } else {
        releaseShield()
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const isPrintScreen = e.key === 'PrintScreen'
      const isSave = (e.ctrlKey || e.metaKey) && k === 's'
      const isPrint = (e.ctrlKey || e.metaKey) && k === 'p'
      const isMacShot = e.metaKey && e.shiftKey && ['3', '4', '5'].includes(k)
      const isWinSnip = (e.metaKey || e.ctrlKey) && e.shiftKey && k === 's'
      const isMetaOrShiftTrigger = e.key === 'Meta' && e.shiftKey
      const isDevTools =
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(k))

      if (isPrintScreen || isMacShot || isWinSnip || isMetaOrShiftTrigger) {
        engageTemporarily(1600)
        reportEvent('SCREENSHOT_ATTEMPT', e.key)
      } else if (isPrint) {
        e.preventDefault()
        engageTemporarily(1600)
        reportEvent('PRINT_ATTEMPT', e.key)
      } else if (isSave) {
        e.preventDefault()
        reportEvent('DOWNLOAD_ATTEMPT', e.key)
      } else if (isDevTools) {
        reportEvent('DEVTOOLS_SHORTCUT', e.key)
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        engageTemporarily(1600)
        reportEvent('SCREENSHOT_ATTEMPT', 'PrintScreen-keyup')
      }
    }

    const onBeforePrint = () => {
      engageShieldNow()
      reportEvent('PRINT_ATTEMPT')
    }
    const onAfterPrint = () => releaseShield()

    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('keyup', onKeyUp, true)
    window.addEventListener('beforeprint', onBeforePrint)
    window.addEventListener('afterprint', onAfterPrint)

    return () => {
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('keyup', onKeyUp, true)
      window.removeEventListener('beforeprint', onBeforePrint)
      window.removeEventListener('afterprint', onAfterPrint)
    }
  }, [engageShieldNow, releaseShield, engageTemporarily, reportEvent])

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault()
        engageTemporarily(1000)
        reportEvent('CONTEXT_MENU')
      }}
      onDragStart={(e) => {
        e.preventDefault()
        reportEvent('DOWNLOAD_ATTEMPT', 'drag')
      }}
      className={`protected-photo-root relative overflow-hidden select-none bg-[var(--bg-raised)] ${aspectClassName} ${className}`}
      style={{
        WebkitUserSelect: 'none',
        userSelect: 'none',
        WebkitTouchCallout: 'none',
      }}
      aria-label={alt}
      role="img"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block pointer-events-none"
        style={{ opacity: loaded ? 1 : 0, visibility: loaded ? 'visible' : 'hidden' }}
        draggable={false}
      />

      {/* Transparent capture-blocking shield */}
      <div
        className="absolute inset-0 z-10 pointer-events-auto"
        onContextMenu={(e) => {
          e.preventDefault()
          engageTemporarily(1000)
          reportEvent('CONTEXT_MENU')
        }}
      />

      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-raised)]">
          <div className="w-6 h-6 border border-[var(--gold)]/40 border-t-[var(--gold)] rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[var(--bg-raised)] text-[var(--cream-muted)]">
          <p className="text-[10px] font-mono tracking-widest uppercase">Media Unavailable</p>
        </div>
      )}

      {/* Instant synchronous shield overlay — toggled via ref without waiting for React */}
      <div
        ref={shieldRef}
        style={{ display: 'none' }}
        className="absolute inset-0 z-30 flex-col items-center justify-center bg-[var(--black)] text-center p-4"
      >
        <ShieldCheck size={20} className="text-[var(--gold)] mb-2" />
        <p className="text-[10px] font-mono tracking-[0.25em] text-[var(--gold)] uppercase">
          Protected Media
        </p>
        <p className="text-[9px] font-mono text-[var(--cream-muted)] mt-1">
          Return focus to view
        </p>
      </div>

      {/* Subtle forensic attribution badge */}
      {showBadge && loaded && sessionCode && (
        <div
          ref={badgeRef}
          className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-[var(--black)]/75 backdrop-blur-sm border border-[var(--gold)]/25 pointer-events-none"
        >
          <ShieldCheck size={10} className="text-[var(--gold)]" />
          <span className="text-[8px] font-mono tracking-widest text-[var(--cream-dim)] uppercase">
            {sessionCode}
          </span>
        </div>
      )}
    </div>
  )
}
