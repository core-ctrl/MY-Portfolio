// ── Portfolio Data Schema Types ───────────────────────────────────────────
// All actual content is stored in MongoDB so this repository works cleanly
// as an open-source template with zero hardcoded personal data.

export type EducationItem = {
  institution: string
  degree: string
  period: string
  grade?: string
  current: boolean
  logo: string
}

export type ClientItem = {
  name: string
  role: string
  type: string
  period: string
}

export type VideoWork = {
  id: number
  title: string
  client: string
  year: number
  tool: string
  category: string
  isYouTube: boolean
  video: string
  thumbnail: string
}

export type Achievement = {
  title: string
  subtitle: string
  date: string
  icon: string
  color: string
  description: string
  medals: { lift: string; photo: string; slot?: string }[]
}

export type ProjectStatus = 'Live' | 'In Development'

export type ProjectGroup = 'orbit' | 'independent'

export type ProjectCategoryTag = 'AI & Search' | 'Full-Stack' | 'Cloud & Security'

export type Project = {
  id: string
  order: number
  title: string
  subtitle: string
  status: ProjectStatus
  statusNote?: string
  license?: string
  affiliation: string
  group: ProjectGroup
  categories: ProjectCategoryTag[]
  description: string
  honestyNote?: string
  tech: string[]
  color: string
  featured: boolean
  benchmark?: {
    label: string
    metrics: string[]
  }
  links: {
    live: string | null
    github: string | null
    org?: string | null
    article?: string | null
    contact?: string | null
  }
  highlights: string[]
}

export type SkillCategory = {
  key: string
  label: string
  color: string
  description?: string
  items: string[]
}

export type OrganizationInfo = {
  name: string
  role: string
  url: string
  githubOrg: string
  contactEmail: string
  description: string
}

export type PortfolioProfile = {
  name: string
  fullName: string
  monogram: string
  headline: string
  tagline: string
  bio: string
  location: string
  university: string
  domain: string
  estYear: string
  heroRoles: string[]
  aboutFacts: { num: string; tag: string; title: string; body: string }[]
  organization: OrganizationInfo
  contact: {
    email: string
    github: string
    linkedin: string
    instagram_edit?: string
    instagram_personal?: string
    discord?: string
    theorbit?: string
    theorbitGithub?: string
  }
  protectedMediaSlots: string[]
  education: EducationItem[]
  skillCategories: SkillCategory[]
  allSkills: string[]
  certifications?: { title: string; issuer: string; status: string }[]
  clients: ClientItem[]
  videos: VideoWork[]
  videoCategories: string[]
  achievements: Achievement[]
  stats: { label: string; value: string }[]
}

export type PortfolioPayload = {
  profile: PortfolioProfile
  projects: Project[]
  configured: boolean
}
