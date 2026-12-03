# Adithya K Portfolio

Personal software developer portfolio built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Three.js, showcasing Java and Spring backend projects, technical skills, open-source contributions, and a downloadable resume.

## Features

- **Hero & Downloadable Resume**: Space-themed intro with custom AK branding, Open-to-Work availability cue, scroll-down indicator, and sanitized resume download.
- **Technical Skills (5 Responsive Rows)**: 31 technologies arranged in a tapered 10 / 8 / 6 / 4 / 3 responsive grid with keyboard focus states, tooltips, and `prefers-reduced-motion` support.
- **Security Showcase**: Interactive hover padlock highlight paired with security-by-design messaging.
- **Featured Project & Architecture**: Expandable overview, verified Spring Security & ThreatDetector architecture diagram, and keyboard-accessible screenshot preview modal for *API Defense Intelligence*.
- **Open Source & Live Developer Activity**: Real-time cached GitHub PR status for Elasticsearch PR [#167827](https://github.com/elastic/elasticsearch/pull/167827), plus live GitHub contribution heatmap and LeetCode problem-solving statistics.
- **Let's Connect, Resume Preview & Scroll Progress**: Accessible contact section with validated `mailto:` draft flow, modal PDF resume preview (`Escape` / focus trap / fallback), and throttled top scroll progress bar.
- **Adaptive 3D Starfield**: Lightweight WebGL starfield rendered via Three.js with DPR/FPS throttling, automatic tab/modal pausing, and reduced-motion support.

## Environment Configuration (Optional)

Server API routes (`/api/github/pr`, `/api/activity/github`, `/api/activity/leetcode`) work without credentials and cache responses cleanly. To raise GitHub API rate limits on a server deployment, copy `.env.example` to `.env.local` (or configure `GITHUB_TOKEN` in Vercel Project Settings -> Environment Variables) and set:

```env
GITHUB_TOKEN=your_read_only_token
```

Never expose `GITHUB_TOKEN` to client components or commit `.env.local`.

## Deployment (Vercel)

Configured for standard Next.js deployment on Vercel (`npm ci` / `npm install`, `next build`, production branch `main`, Node.js `>=20.9.0`). API routes (`/api/github/pr`, `/api/activity/github`, `/api/activity/leetcode`) run as serverless functions with CDN `s-maxage` caching (`no-store` on transient upstream errors).

## Development & Validation

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

## Attribution & Snapshot Reconstruction

- **Template Attribution**: The initial layout, Three.js starfield structure, and component architecture are adapted from [Space Portfolio by Sanidhya Kumar Verma](https://github.com/sanidhyy/space-portfolio), copyright 2024, under the preserved MIT [LICENSE](./LICENSE).
- **Public History Reconstruction**: This repository reconstructs the six private development stages cleanly from an empty repository using current commit timestamps, excluding unverified assets from every commit. Key deviations from the private snapshots:
  1. **Media & Hero Graphic (Stage 1+)**: Inherited unattributed template videos (`blackhole.webm`, `skills-bg.webm`, `encryption-bg.webm`), logo/lock/favicon icons, placeholder project images, and `hero-bg.svg` (which embedded third-party logos) were replaced with original cosmic media and an original dark-purple space/programming `public/hero-bg.svg`. Unused template PNGs, upstream screenshots, `CONTRIBUTING.md`, `.github/FUNDING.yml`, `netlify.toml`, and `pnpm-lock.yaml` were omitted.
  2. **Skill Icons (Stages 2–5)**: Unverified inline trademark SVG artwork in private snapshots 2–4 and unverified third-party brand SVGs/PNGs in snapshot 5 were replaced with verified open-licensed official logos (8 skills) and original, non-trademarked colorful vector illustrations (23 skills), preserving all 31 skills, five rows, sizing, animations, and tooltips.
  3. **Metadata & Contacts**: `package.json`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and issue template config were personalized for [Adithya-k05/Adithya-K-Portfolio](https://github.com/Adithya-k05/Adithya-K-Portfolio).

See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for the complete asset inventory, licenses, and required attributions.
