import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import SmoothScroll from '@/components/layout/SmoothScroll'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import PixelCat from '@/components/ui/PixelCat'
import { PortfolioProvider } from '@/components/providers/PortfolioProvider'
import { loadPortfolioFromDb } from '@/lib/portfolio-service'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { profile, configured } = await loadPortfolioFromDb()
  const title = configured
    ? `${profile.fullName} — ${profile.headline}`
    : 'Portfolio Template — MongoDB-Backed'
  const description = profile.bio

  return {
    title,
    description,
    keywords: [
      profile.fullName,
      'Software Engineer',
      'AI/ML Engineer',
      'Cybersecurity',
      'AppSec',
      'THE ORBIT',
      'Next.js',
      'TypeScript',
    ].filter(Boolean),
    authors: [{ name: profile.fullName }],
    openGraph: {
      title,
      description,
      type: 'website',
    },
    robots: 'index, follow',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialData = await loadPortfolioFromDb()

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,300&family=JetBrains+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-x-hidden min-h-screen">
        <ThemeProvider>
          <PortfolioProvider initialData={initialData}>
            <SmoothScroll>{children}</SmoothScroll>
            <PixelCat />
            <Analytics />
          </PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
