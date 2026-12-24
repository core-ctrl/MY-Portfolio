import { NextResponse } from 'next/server'
import { loadPortfolioFromDb } from '@/lib/portfolio-service'

export const dynamic = 'force-dynamic'

export async function GET() {
  const payload = await loadPortfolioFromDb()
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  })
}
