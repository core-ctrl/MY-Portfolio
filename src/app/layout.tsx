import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import SmoothScroll from '@/components/layout/SmoothScroll'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import PixelCat from '@/components/ui/PixelCat'
import { PortfolioProvider } from '@/components/providers/PortfolioProvider'
import { loadPortfolioFromDb } from '@/lib/portfolio-service'

export const dynamic = 'force-dynamic'

function getBaseUrl(domain?: string): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || domain?.trim() || 'https://parupallisaiharshitha.in'
  return raw.startsWith('http') ? raw.replace(/\/$/, '') : `https://${raw.replace(/\/$/, '')}`
}

export async function generateMetadata(): Promise<Metadata> {
  const { profile, configured } = await loadPortfolioFromDb()
  const baseUrl = getBaseUrl(profile.domain)
  const title = configured
    ? `${profile.fullName} — ${profile.headline}`
    : 'Portfolio Template — MongoDB-Backed'
  const description = configured
    ? profile.bio
    : 'Portfolio template backed by MongoDB.'

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${profile.name}`,
    },
    description,
    applicationName: profile.fullName,
    alternates: {
      canonical: '/',
    },
    keywords: [
      profile.fullName,
      profile.name,
      'THE ORBIT',
      'theorbit.in',
      'Orbit Finds',
      'Rushes',
      'Orbit Cloud',
      'Orbit Observability',
      'KLEFIT',
      'KL University',
      'Full-Stack Developer',
      'AWS Cloud Practitioner',
      'Spring Boot',
      'MongoDB',
      'Next.js',
      'TypeScript',
      'Video Editor',
      'Powerlifter',
    ].filter(Boolean),
    authors: [{ name: profile.fullName, url: baseUrl }],
    creator: profile.fullName,
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: profile.fullName,
      locale: 'en_US',
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialData = await loadPortfolioFromDb()
  const { profile, configured } = initialData
  const baseUrl = getBaseUrl(profile.domain)

  const sameAs = [
    profile.contact.github,
    profile.contact.linkedin,
    profile.organization?.url,
    profile.organization?.githubOrg,
    profile.contact.instagram_personal,
    profile.contact.instagram_edit,
  ].filter(Boolean)

  // Structured JSON-LD so Google connects name, THE ORBIT, profiles, and credentials.
  // Intentionally omits raw protected portrait URLs.
  const jsonLd = configured
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${baseUrl}/#website`,
            url: baseUrl,
            name: profile.fullName,
            description: profile.bio,
            inLanguage: 'en',
          },
          {
            '@type': 'Person',
            '@id': `${baseUrl}/#person`,
            name: profile.fullName,
            alternateName: profile.name,
            url: baseUrl,
            jobTitle: profile.headline,
            description: profile.bio,
            sameAs,
            knowsAbout: profile.allSkills?.slice(0, 18),
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': baseUrl,
            },
            affiliation: {
              '@type': 'CollegeOrUniversity',
              name: profile.university,
            },
            founder: profile.organization?.name
              ? {
                  '@type': 'Organization',
                  name: profile.organization.name,
                  url: profile.organization.url,
                }
              : undefined,
            hasCredential: profile.certifications?.map((c) => ({
              '@type': 'EducationalOccupationalCredential',
              name: c.title,
              recognizedBy: { '@type': 'Organization', name: c.issuer },
            })),
          },
        ],
      }
    : null

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,300&family=JetBrains+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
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
