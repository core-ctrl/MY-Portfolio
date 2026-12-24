# MongoDB-Backed Developer Portfolio Template

A dark, high-contrast Next.js 15 portfolio template designed for **Software Engineers, AI/ML Engineers, and Cybersecurity** practitioners. All profile data, flagship projects, skills, and protected media references are stored in **MongoDB** so the repository itself stays completely free of hardcoded personal information.

## Key Features

- **100% MongoDB-Driven Content:** Profile, projects, skills, achievements, and media URLs live in MongoDB (`profile`, `projects`, `protected_media` collections).
- **Recruiter-Ready Project Showcase:**
  - Filterable by **All / AI & Search / Full-Stack / Cloud & Security**
  - Clear separation between an organization/ecosystem section and independent platforms
  - Honest status badges (`Live` vs `In Development`), licenses, verified benchmarks, and direct Live/GitHub buttons
- **Professional Inquiry Moderation:** Client-side and server-side content filtering in `/api/contact` blocks profanity, abusive language, and personal/romantic terms (including leetspeak and obfuscations), logging attempts in MongoDB `security_events` and storing valid inquiries in `contact_submissions`.
- **Protected Portrait Media & Forensic Attribution:**
  - Portraits are proxied through `/api/protected-image/[slot]` (raw image URLs never appear in client bundles)
  - Rendered onto an HTML5 `<canvas>` with an HMAC-signed `HttpOnly; SameSite=Strict` session (`viewer_sessions`)
  - Dual watermarking: pixel LSB steganographic encoding + subtle diagonal forensic code (`SH-XXXX-XXXX`)
  - Deterrence against right-click, drag, print (`@media print`), tab blur, and screenshot/DevTools shortcuts, logged via `/api/security-event`
  - Admin lookup endpoint `POST /api/admin/trace-watermark` (requires `x-admin-secret` header) to map a leaked session code back to IP, headers, user-agent, and logged events

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   Required:
   - `MONGODB_URI`
   - `MONGODB_DB_NAME` (default: `portfolio`)
   - `SESSION_SECRET` (random 64-char hex)
   - `ADMIN_SECRET` (random 64-char hex)

3. **Seed MongoDB:**
   ```bash
   node scripts/seed-portfolio.mjs
   ```
   > **Atlas tip:** Make sure your current IP address (or deployment egress IP) is allowed under **MongoDB Atlas → Security → Network Access**, otherwise Atlas closes TLS with `SSL alert number 80`.

4. **Run locally:**
   ```bash
   npm run dev
   ```

## Tracing a Forensic Watermark (Admin Only)

```bash
curl -X POST https://your-domain.com/api/admin/trace-watermark \
  -H "Content-Type: application/json" \
  -H "x-admin-secret: YOUR_ADMIN_SECRET" \
  -d '{"sessionCode":"SH-XXXX-XXXX"}'
```

Returns the matching `viewer_sessions` record (IP, forwarded headers, user-agent, timestamps) along with `securityEvents` and `contactSubmissions`.

## License

MIT
