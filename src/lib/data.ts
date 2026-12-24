// ── Template Compatibility Layer ──────────────────────────────────────────
// Personal portfolio data is loaded dynamically from MongoDB at runtime via
// src/lib/portfolio-service.ts and <PortfolioProvider>.
// Keep this file free of hardcoded personal data so the repository remains
// clean and reusable as an open-source template.

export type {
  EducationItem,
  ClientItem,
  VideoWork,
  Achievement,
  Project,
} from './types'

export const siteData = {
  discord: {
    userId: process.env.NEXT_PUBLIC_DISCORD_USER_ID || '',
    guildId: process.env.NEXT_PUBLIC_DISCORD_GUILD_ID || '',
  },
}
