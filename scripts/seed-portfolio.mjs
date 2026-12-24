// ── MongoDB Portfolio Seed Script ─────────────────────────────────────────
// Usage:
//   node scripts/seed-portfolio.mjs                -> writes local snapshot + seeds MongoDB
//   node scripts/seed-portfolio.mjs --write-local  -> writes gitignored .portfolio-data.json only
//
// Reads MONGODB_URI and MONGODB_DB_NAME from environment or .env.local.

import fs from 'node:fs'
import path from 'node:path'
import { MongoClient } from 'mongodb'

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) process.env[key] = val
  }
}

loadEnvLocal()

const uri = process.env.MONGODB_URI?.trim()
const dbName = process.env.MONGODB_DB_NAME?.trim() || 'portfolio'

const profile = {
  _id: 'main',
  name: 'Sai Harshitha',
  fullName: 'Parupalli Sai Harshitha',
  monogram: 'SH',
  headline: 'Founder · Builder · Engineer · Creator',
  tagline: 'Founder of THE ORBIT · Builder · Content Creator · Powerlifter',
  bio: 'Founder of THE ORBIT — an independent software ecosystem built around inspectable tools and human control. I build products across the stack, explore how systems work under the hood, create Instagram edits, and compete in powerlifting.',
  location: 'Andhra Pradesh, India',
  university: 'KL University',
  domain: 'https://parupallisaiharshitha.in',
  estYear: '2024',
  heroRoles: ['BUILDER', 'FOUNDER', 'CREATOR', 'SAI HARSHITHA'],
  aboutFacts: [
    {
      num: '01',
      tag: 'THE ORBIT',
      title: 'Founder',
      body: 'Building an independent ecosystem of self-hosted, inspectable tools — from open-source discovery to cloud and observability.',
    },
    {
      num: '02',
      tag: 'Systems & Code',
      title: 'Builder',
      body: 'Working across TypeScript, Java Spring Boot, Python FastAPI, Rust, MongoDB, PostgreSQL, Redis, Docker, and AWS.',
    },
    {
      num: '03',
      tag: 'Instagram & Film',
      title: 'Creator',
      body: 'Producing reels, promos, and long-form edits with DaVinci Resolve and CapCut for campus teams, campaigns, and my own pages.',
    },
    {
      num: '04',
      tag: 'Strength',
      title: 'Powerlifter',
      body: '3× District Gold Medalist (2026). Consistency under load keeps everything else sharp.',
    },
  ],
  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      status: 'Certified',
    },
  ],
  organization: {
    name: 'THE ORBIT',
    role: 'Founder & Solo Developer',
    url: 'https://theorbit.in',
    githubOrg: 'https://github.com/TheOrbit-Org',
    contactEmail: 'admin@theorbit.in',
    description:
      'An independent software ecosystem built around running your own tools, keeping infrastructure inspectable, and keeping humans in control.',
  },
  contact: {
    email: '',
    github: 'https://github.com/core-ctrl',
    linkedin: 'https://www.linkedin.com/in/parupalli-saiharshitha-51087b325',
    instagram_edit: 'https://www.instagram.com/editsz537',
    instagram_personal: 'https://www.instagram.com/its.harshi05',
    discord: 'https://discord.com/users/1446545846244999178',
    theorbit: 'https://theorbit.in',
    theorbitGithub: 'https://github.com/TheOrbit-Org',
  },
  protectedMediaSlots: ['portrait-primary', 'portrait-secondary'],
  education: [
    {
      institution: 'KL University',
      degree: 'B.Tech — Computer Science & Information Technology',
      period: '2022 – Present',
      grade: 'Ongoing',
      current: true,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f8/Koneru_Lakshmaiah_Education_Foundation_logo.png/200px-Koneru_Lakshmaiah_Education_Foundation_logo.png',
    },
  ],
  // Audited directly from local repositories (implemented stacks distinguished from experiments)
  skillCategories: [
    {
      key: 'languages',
      label: 'Languages',
      color: '#C9A66B',
      items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'Rust', 'SQL'],
    },
    {
      key: 'frontend',
      label: 'Frontend & Mobile',
      color: '#6a50ff',
      items: [
        'Next.js',
        'React',
        'Tailwind CSS',
        'Redux Toolkit',
        'Zustand',
        'TanStack Query',
        'Framer Motion',
        'GSAP',
        'Lenis',
        'Three.js / R3F',
        'Recharts',
        'React Flow',
        'Monaco / xterm.js',
        'Capacitor (Android)',
      ],
    },
    {
      key: 'backend',
      label: 'Backend & APIs',
      color: '#22d3ee',
      items: [
        'Node.js',
        'Spring Boot',
        'Fastify',
        'Express',
        'FastAPI',
        'Axum / Tokio (Rust)',
        'REST & SSE',
        'WebSockets / Socket.IO',
        'OpenAPI / Swagger',
      ],
    },
    {
      key: 'databases',
      label: 'Databases & Caching',
      color: '#10b981',
      items: [
        'MongoDB',
        'Mongoose / Motor',
        'Spring Data MongoDB',
        'PostgreSQL',
        'SQLite',
        'SQLAlchemy / JPA',
        'Redis',
        'Upstash Redis',
      ],
    },
    {
      key: 'security',
      label: 'Auth & Security',
      color: '#f43f5e',
      items: [
        'Spring Security',
        'OAuth 2.0 / OIDC',
        'PKCE S256',
        'Microsoft Entra ID',
        'JWT / jose / NextAuth',
        'Argon2 / bcrypt / PBKDF2',
        'BouncyCastle',
        'CSRF & CSP Nonces',
        'SSRF & Rate Limiting',
        'RBAC & Audit Logs',
      ],
    },
    {
      key: 'cloud',
      label: 'Cloud & Infrastructure',
      color: '#f59e0b',
      items: [
        'AWS Cloud Practitioner',
        'Docker & Compose',
        'Kubernetes Client',
        'Nginx',
        'Cloudflare',
        'Cloudinary',
        'Supabase',
        'Firebase',
        'GitHub Actions',
      ],
    },
    {
      key: 'ai',
      label: 'AI, Search & ML',
      color: '#38bdf8',
      description: 'Core search implemented in TypeScript; LoRA/ONNX explored in Guardian.',
      items: [
        'BM25 + RRF Ranking',
        'TF-IDF Micro-Models',
        'Intent Parsing',
        'Recommendation Engines',
        'PyTorch / Transformers (exp)',
        'PEFT / ONNX Runtime (exp)',
      ],
    },
    {
      key: 'creative',
      label: 'Creative & Media',
      color: '#e879f9',
      items: [
        'DaVinci Resolve',
        'CapCut',
        'Color Grading',
        'Short-Form Reels',
        'Long-Form Editing',
        'Visual Storytelling',
      ],
    },
  ],
  allSkills: [
    'TypeScript',
    'Java',
    'Python',
    'Rust',
    'Next.js',
    'React',
    'Spring Boot',
    'Fastify',
    'FastAPI',
    'Axum',
    'Express',
    'MongoDB',
    'PostgreSQL',
    'Redis',
    'SQLite',
    'OAuth 2.0 / OIDC',
    'Spring Security',
    'AWS Cloud Practitioner',
    'Docker',
    'Kubernetes',
    'Nginx',
    'Socket.IO',
    'BM25 & RRF',
    'DaVinci Resolve',
  ],
  clients: [
    { name: 'THE ORBIT', role: 'Founder & Solo Developer', type: 'Ecosystem', period: 'Active' },
    { name: 'EFIT · KL University', role: 'KLEFIT Platform', type: 'University', period: 'Live' },
    { name: 'KL Radio', role: 'Promos & Event Reels', type: 'Media', period: '2024 – Present' },
    { name: 'KL CIIE', role: 'Hackathon & Event Media', type: 'Club', period: '2025' },
    { name: 'Vijayawada City Police', role: 'Road Safety Campaign', type: 'Campaign', period: '2026' },
  ],
  videos: [
    {
      id: 1,
      title: 'Personal Branding',
      client: 'Self',
      year: 2025,
      tool: 'CapCut',
      category: 'Personal',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1770879319/lv_0_20260205120809_i4qwms.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1770879319/lv_0_20260205120809_i4qwms.jpg',
    },
    {
      id: 2,
      title: 'Personal Branding 2',
      client: 'Self',
      year: 2025,
      tool: 'CapCut',
      category: 'Personal',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1770954059/YouCut_20250929_000110524_lqgs3n.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1770954059/YouCut_20250929_000110524_lqgs3n.jpg',
    },
    {
      id: 3,
      title: 'Influencers Meet',
      client: 'KL Radio',
      year: 2026,
      tool: 'CapCut',
      category: 'Club & Events',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1770899270/YouCut_20260107_085957314_xjaopq.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1770899270/YouCut_20260107_085957314_xjaopq.jpg',
    },
    {
      id: 4,
      title: 'Radio Day',
      client: 'KL Radio',
      year: 2026,
      tool: 'CapCut',
      category: 'Club & Events',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1771050636/lv_0_20260214000803_qggzy3.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1771050636/lv_0_20260214000803_qggzy3.jpg',
    },
    {
      id: 5,
      title: 'SIH — Smart India Hackathon',
      client: 'KL CIIE',
      year: 2025,
      tool: 'CapCut',
      category: 'Club & Events',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1770954058/YouCut_20250916_020159771_novnea.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1770954058/YouCut_20250916_020159771_novnea.jpg',
    },
    {
      id: 6,
      title: 'Road Safety Campaign',
      client: 'Vijayawada City Police',
      year: 2026,
      tool: 'CapCut',
      category: 'City Police',
      isYouTube: false,
      video: 'https://res.cloudinary.com/dkrvtfbor/video/upload/v1770899258/YouCut_20260201_142133807_dnua65.mp4',
      thumbnail: 'https://res.cloudinary.com/dkrvtfbor/video/upload/so_1,w_600/v1770899258/YouCut_20260201_142133807_dnua65.jpg',
    },
    {
      id: 7,
      title: 'Vlog Format',
      client: 'PavanGaming Telugu',
      year: 2026,
      tool: 'DaVinci Resolve',
      category: 'Long Format',
      isYouTube: true,
      video: 'https://www.youtube.com/embed/P6BS0dtsX_4?autoplay=1',
      thumbnail: 'https://img.youtube.com/vi/P6BS0dtsX_4/hqdefault.jpg',
    },
  ],
  videoCategories: ['All', 'Personal', 'Club & Events', 'City Police', 'Long Format'],
  achievements: [
    {
      title: 'District Gold Medalist',
      subtitle: 'Powerlifting — All 3 Categories',
      date: 'February 2026',
      icon: '🏅',
      color: '#f6ac2b',
      description:
        'Won gold across all three categories at the district competition. Lifting keeps my focus grounded outside screens.',
      medals: [
        {
          lift: 'District Gold',
          photo: 'https://res.cloudinary.com/dkrvtfbor/image/upload/v1775379131/IMG_20260209_131906_tgjbd6.jpg',
        },
        {
          lift: 'Appreciation',
          photo: 'https://res.cloudinary.com/dkrvtfbor/image/upload/v1775379131/IMG_20260209_131842_hdr9dv.jpg',
        },
        {
          lift: 'Certified',
          photo: 'https://res.cloudinary.com/dkrvtfbor/image/upload/v1775379131/IMG_20260209_131856_uta9tc.jpg',
        },
      ],
    },
  ],
  stats: [
    { label: 'Projects', value: '6' },
    { label: 'Live', value: '4' },
    { label: 'Gold Medals', value: '3' },
  ],
}

// ONLY flagship projects — THE ORBIT leads with its 4 linked products, KLEFIT separate.
const projects = [
  {
    id: 'orbit-finds',
    order: 1,
    title: 'Orbit Finds',
    subtitle: 'Plain-language search engine for 475+ verified open-source tools and local AI runtimes.',
    status: 'Live',
    license: 'AGPL-3.0',
    affiliation: 'THE ORBIT',
    group: 'orbit',
    categories: ['AI & Search', 'Full-Stack', 'Cloud & Security'],
    description:
      'Open-source repository search engine built to discover 475+ verified open-source tools, local AI runtimes, self-hosted apps, and APIs by plain-language intent instead of GitHub stars alone. Runs a pure TypeScript hybrid retrieval pipeline with zero Python, PyTorch, ONNX, or GPU overhead.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Fastify 5', 'Node.js 22', 'MongoDB Atlas', 'jose', 'Zod', '@xyflow/react', 'Framer Motion'],
    color: '#22d3ee',
    featured: true,
    benchmark: {
      label: 'Held-out 204-query benchmark',
      metrics: ['83.8% hit@1', '98.5% hit@5', '0.906 MRR', '~0.15 ms avg inference'],
    },
    links: {
      live: 'https://orbitfinds.theorbit.in',
      github: 'https://github.com/TheOrbit-Org/Orbitfinds',
      org: 'https://github.com/TheOrbit-Org',
      article: 'https://www.theorbit.in/blog/introducing-orbit-finds',
    },
    highlights: [
      'Pure TypeScript hybrid intent search engine (zero Python/PyTorch/ONNX/GPU): typo and slang normalization, rule-based intent parsing, field-weighted BM25, Reciprocal Rank Fusion (RRF), and a custom TF-IDF micro-model (orbit-discovery-slm-v1, ~483 KB JSON weights, ~0.15 ms avg inference).',
      'Evaluated on a held-out 204-query benchmark: 83.8% hit@1, 98.5% hit@5, and 0.906 MRR.',
      'Honest verification distinguishing OSI-approved open-source licenses from ambiguous ones (CAUTION / UNDER_REVIEW) with zero untrusted code execution.',
      'Automated daily 03:00 UTC GitHub Actions discovery pipeline updating the indexed catalog.',
      'Hardened with OIDC/OAuth 2.0 PKCE S256 (jose RS256 JWKS), server-side RBAC, SSRF validation, rate limiting, and strict HTTP security headers.',
      'Includes a React Flow Architecture Diagram Studio for visually inspecting how indexed tools fit together.',
    ],
  },
  {
    id: 'rushes',
    order: 2,
    title: 'Rushes',
    subtitle: 'Movie social platform and discovery network powered by TMDB metadata.',
    status: 'Live',
    license: 'MIT',
    affiliation: 'THE ORBIT',
    group: 'orbit',
    categories: ['Full-Stack', 'AI & Search', 'Cloud & Security'],
    description:
      'Full-stack movie social platform & cinematic discovery network powered by TMDB metadata (discovery-only; no video content hosted or streamed).',
    tech: ['Next.js', 'React', 'MongoDB', 'Upstash Redis', 'Supabase WebSockets', 'Redux Toolkit', 'Docker'],
    color: '#6a50ff',
    featured: true,
    links: {
      live: 'https://rushes.theorbit.in',
      github: 'https://github.com/core-ctrl/Rushes',
      org: 'https://github.com/TheOrbit-Org',
      article: 'https://www.theorbit.in/blog/inside-rushes',
    },
    highlights: [
      'Next.js Backend-for-Frontend (BFF) proxy keeping TMDB API keys server-side, paired with Upstash Redis sub-millisecond caching.',
      'Social feeds (Takes), user profiles, watchlists, OTT routing, floating HD YouTube trailer modal, and a custom recommendation decision engine.',
      'Real-time peer-to-peer chat, notifications, and Watch Party synchronization via Supabase WebSockets.',
      'JWT + NextAuth hybrid auth with HttpOnly cookies, Zod validation, bcrypt hashing, and 2-step OTP password updates.',
      'Decoupled rushes-admin moderation console, Docker + Nginx deployment, and automated node-cron + mongodump BSON/GZ backup & restore scripts.',
    ],
  },
  {
    id: 'orbit-cloud',
    order: 3,
    title: 'Orbit Cloud',
    subtitle: 'Self-hostable PaaS control plane for personal devices and VPS servers.',
    status: 'In Development',
    license: 'Apache-2.0',
    affiliation: 'THE ORBIT',
    group: 'orbit',
    categories: ['Cloud & Security', 'Full-Stack'],
    description:
      'Self-hostable Platform-as-a-Service designed to turn personal devices or bare-metal/VPS servers into a cloud platform without manual reverse proxies.',
    honestyNote:
      'Published repo contains the Frontend Control Plane. Backend orchestration daemon and installers are under active development.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Query', 'Zustand', 'fflate', 'Tailwind CSS v4'],
    color: '#10b981',
    featured: false,
    links: {
      live: null,
      github: 'https://github.com/TheOrbit-Org/OrbitCloud',
      org: 'https://github.com/TheOrbit-Org',
    },
    highlights: [
      'HttpOnly SameSite=Strict cookies, x-csrf-token validation, zero browser-storage tokens, per-request CSP nonces via proxy.ts.',
      'Tunnel networking, GitHub or client-side .zip (fflate) deploy with SSE logs and write-only encrypted env vars.',
      'Custom Domain Attach flow: PENDING → DNS_OK → TUNNEL_CONNECTED → LIVE.',
    ],
  },
  {
    id: 'orbit-observability',
    order: 4,
    title: 'Orbit Observability',
    subtitle: 'Telemetry, host metrics, SDK clients, and Guardian AI root-cause UI.',
    status: 'In Development',
    affiliation: 'THE ORBIT',
    group: 'orbit',
    categories: ['Cloud & Security', 'AI & Search', 'Full-Stack'],
    description:
      'Web interface unifying application telemetry, host infrastructure metrics, Orbit SDK clients, and Guardian AI root-cause assistance.',
    honestyNote:
      'Frontend repository only; some billing/quota views await API wiring and the browser IDE is paused.',
    tech: ['Next.js 15', 'React 18', 'TypeScript', 'Zustand', 'Recharts', 'Socket.IO'],
    color: '#f43f5e',
    featured: false,
    links: {
      live: null,
      github: 'https://github.com/TheOrbit-Org/THE-ORBIT-Observability-',
      org: 'https://github.com/TheOrbit-Org',
    },
    highlights: [
      'Same-origin Next.js BFF proxy keeping HttpOnly session and CSRF cookies off localStorage and URLs.',
      'Connects to Java core API and Socket.IO realtime telemetry streams.',
    ],
  },
  {
    id: 'orbit-welcome',
    order: 5,
    title: 'theorbit.in Hub',
    subtitle: 'Official ecosystem hub and engineering journal.',
    status: 'Live',
    affiliation: 'THE ORBIT',
    group: 'orbit',
    categories: ['Full-Stack'],
    description:
      'Official Orbit ecosystem hub and engineering journal featuring an interactive 3D dotted globe canvas, roadmap, custom pixel SVG glyphs, and JSON-LD SEO.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Radix UI'],
    color: '#C9A66B',
    featured: false,
    links: {
      live: 'https://theorbit.in',
      github: 'https://github.com/core-ctrl/Orbit-WelcomePage',
      org: 'https://github.com/TheOrbit-Org',
    },
    highlights: [
      'Engineering write-ups at /blog/introducing-orbit-finds and /blog/inside-rushes.',
      'Interactive 3D dotted globe canvas, scroll-driven roadmap, and structured SEO.',
    ],
  },
  {
    id: 'klefit',
    order: 6,
    title: 'KLEFIT — EFIT CS&IT Platform',
    subtitle: 'Official CS&IT student body platform, portal, and RBAC admin console at KL University.',
    status: 'Live',
    license: 'MIT',
    affiliation: 'Independent · KL University',
    group: 'independent',
    categories: ['Full-Stack', 'Cloud & Security'],
    description:
      'Official platform for EFIT (Department of CS&IT, KL University) combining public editorial showcases, event operations, a student portal, and a role-based Admin Console.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Express 5', 'MongoDB Atlas', 'Mongoose 9', 'Entra ID OAuth', 'Cloudinary'],
    color: '#f59e0b',
    featured: true,
    links: {
      live: 'https://klefit.in',
      github: 'https://github.com/core-ctrl/KLEFIT',
      contact: 'efitklcsit@gmail.com',
    },
    highlights: [
      'Multi-scene public showcase, 3D /core-team depth view, event routes (/events/rubix, /events/fornix, /events/forensic), and /gallery.',
      'Student Portal (/portal) & RBAC Admin Console (/admin): JWT auth, PBKDF2 hashing, Microsoft Entra ID OAuth 2.0, module permissions, and audit logs.',
      'Express 5 + MongoDB Atlas (13 schemas), Cloudinary + Multer (4 MB serverless buffer), Nodemailer, and maintenance proxy.',
    ],
  },
]

const protectedMedia = [
  {
    slot: 'portrait-primary',
    url: 'https://res.cloudinary.com/jjwsbsaj/image/upload/v1794075789/efit_profiles/b7eq90u4zvwgs52ko4up.jpg',
    label: 'Primary Portrait',
  },
  {
    slot: 'portrait-secondary',
    url: 'https://res.cloudinary.com/dkrvtfbor/image/upload/v1778848190/1_oozjae.jpg',
    label: 'Secondary Portrait',
  },
]

async function seed() {
  const writeLocalOnly = process.argv.includes('--write-local')
  const { _id: _ignoreId, ...profileWithoutId } = profile
  void _ignoreId
  const snapshotPath = path.resolve(process.cwd(), '.portfolio-data.json')
  fs.writeFileSync(
    snapshotPath,
    JSON.stringify({ profile: profileWithoutId, projects, protectedMedia }, null, 2),
    'utf8'
  )
  console.log('✓ Wrote gitignored local snapshot: .portfolio-data.json')

  if (writeLocalOnly) return

  if (!uri || uri.includes('<username>')) {
    console.error('Error: Set a valid MONGODB_URI in .env.local before seeding MongoDB.')
    process.exit(1)
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    tls: true,
    family: 4,
  })
  try {
    await client.connect()
    const db = client.db(dbName)

    console.log(`Connected to MongoDB database: "${dbName}"`)

    await db.collection('profile').replaceOne({ _id: 'main' }, profile, { upsert: true })
    console.log('✓ Seeded profile document')

    await db.collection('projects').deleteMany({})
    await db.collection('projects').insertMany(projects)
    await db.collection('projects').createIndex({ order: 1 })
    await db.collection('projects').createIndex({ id: 1 }, { unique: true })
    console.log(`✓ Seeded ${projects.length} flagship projects`)

    for (const media of protectedMedia) {
      await db.collection('protected_media').replaceOne({ slot: media.slot }, media, { upsert: true })
    }
    await db.collection('protected_media').createIndex({ slot: 1 }, { unique: true })
    console.log(`✓ Seeded ${protectedMedia.length} protected media slots`)

    await db.collection('viewer_sessions').createIndex({ sessionId: 1 }, { unique: true })
    await db.collection('viewer_sessions').createIndex({ sessionCode: 1 }, { unique: true })
    await db.collection('viewer_sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
    await db.collection('security_events').createIndex({ sessionId: 1, createdAt: -1 })
    await db.collection('security_events').createIndex({ eventType: 1, createdAt: -1 })
    await db.collection('contact_submissions').createIndex({ createdAt: -1 })
    console.log('✓ Created indexes')
  } finally {
    await client.close()
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
