import fs from 'node:fs'
import path from 'node:path'
import { getDb } from './mongodb'
import type { PortfolioPayload, PortfolioProfile, Project } from './types'

export const EMPTY_TEMPLATE_PROFILE: PortfolioProfile = {
  name: 'Portfolio Template',
  fullName: 'Configure MongoDB',
  monogram: 'PT',
  headline: 'Connect MONGODB_URI & run the seed script',
  tagline: 'Template Repository · MongoDB-Backed Portfolio',
  bio: 'This portfolio is a reusable template powered by MongoDB. Set MONGODB_URI in your environment and run scripts/seed-portfolio.mjs to load your profile, projects, and protected media.',
  location: 'Not configured',
  university: 'Not configured',
  domain: '',
  estYear: '2026',
  heroRoles: ['BUILDER', 'ENGINEER', 'CREATOR', 'PORTFOLIO'],
  aboutFacts: [],
  organization: {
    name: '',
    role: '',
    url: '',
    githubOrg: '',
    contactEmail: '',
    description: '',
  },
  contact: {
    email: '',
    github: '',
    linkedin: '',
  },
  protectedMediaSlots: [],
  education: [],
  skillCategories: [],
  allSkills: [],
  clients: [],
  videos: [],
  videoCategories: ['All'],
  achievements: [],
  stats: [],
}

type LocalSnapshot = {
  profile?: PortfolioProfile
  projects?: Project[]
  protectedMedia?: { slot: string; url: string; label?: string }[]
}

function readLocalSnapshot(): LocalSnapshot | null {
  try {
    const filePath = path.resolve(process.cwd(), '.portfolio-data.json')
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(raw) as LocalSnapshot
  } catch {
    return null
  }
}

export async function loadPortfolioFromDb(): Promise<PortfolioPayload> {
  try {
    const db = await getDb()
    if (db) {
      const [profileDoc, projectDocs] = await Promise.all([
        db.collection('profile').findOne({ _id: 'main' as never }),
        db.collection('projects').find({}).sort({ order: 1 }).toArray(),
      ])

      if (profileDoc) {
        const { _id: _ignoredId, ...profileRest } = profileDoc as Record<string, unknown>
        void _ignoredId

        const projects: Project[] = projectDocs.map((doc) => {
          const { _id: _pId, ...rest } = doc as Record<string, unknown>
          void _pId
          return rest as Project
        })

        return {
          profile: profileRest as unknown as PortfolioProfile,
          projects,
          configured: true,
        }
      }
    }
  } catch {
    // Warning already emitted by mongodb.ts cooldown logger
  }

  // Fallback to gitignored local snapshot (.portfolio-data.json) if Atlas is
  // temporarily unreachable (e.g. IP not yet whitelisted) or not seeded yet.
  const local = readLocalSnapshot()
  if (local?.profile) {
    return {
      profile: local.profile,
      projects: local.projects || [],
      configured: true,
    }
  }

  return { profile: EMPTY_TEMPLATE_PROFILE, projects: [], configured: false }
}

export async function getProtectedMediaUrl(slot: string): Promise<string | null> {
  try {
    const db = await getDb()
    if (db) {
      const doc = await db.collection('protected_media').findOne({ slot })
      if (doc && typeof doc.url === 'string') return doc.url
    }
  } catch {
    // Warning already emitted by mongodb.ts cooldown logger
  }

  const local = readLocalSnapshot()
  const entry = local?.protectedMedia?.find((m) => m.slot === slot)
  return entry?.url || null
}
