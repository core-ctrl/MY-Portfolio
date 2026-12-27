import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Parupalli Sai Harshitha — Founder · Builder · Engineer · Creator'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Branded social preview card — intentionally avoids exposing protected portrait media.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0e0d0b',
          padding: '72px 84px',
          border: '1px solid rgba(201,166,107,0.28)',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <span
            style={{
              color: '#C9A66B',
              fontSize: 22,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
            }}
          >
            SH / 2026
          </span>
          <span
            style={{
              color: '#a89f8f',
              fontSize: 18,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            theorbit.in
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              color: '#ede8de',
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
            }}
          >
            PARUPALLI SAI HARSHITHA
          </div>
          <div
            style={{
              color: '#C9A66B',
              fontSize: 26,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          >
            Founder · Builder · Engineer · Creator
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            borderTop: '1px solid rgba(201,166,107,0.25)',
            paddingTop: '24px',
            color: '#a89f8f',
            fontSize: 20,
          }}
        >
          <span>Founder of THE ORBIT</span>
          <span>parupallisaiharshitha.in</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
