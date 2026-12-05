# Karim Shabana — Developer Portfolio

Personal portfolio web application for **Karim Shabana (`KMS74`)** — Frontend & Full-Stack Software Engineer — designed for **remote roles**, **freelance product builds**, and **relocation-sponsored engineering opportunities (Europe & GCC)**.

Built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui (`@base-ui/react`)**, and **Motion**.

---

## Highlights

- **Midnight Obsidian Glassmorphism Theme**: Custom OKLCH Electric Indigo / Violet & Cyber Cyan dark theme with a Frosted Ice Light mode toggle (`next-themes`), ambient aurora backdrop, spotlight hover cards, and a custom gradient scrollbar.
- **Live GitHub Sync (`KMS74`)**: Cached server-side GitHub API integration using Next.js 16 `'use cache'` (`cacheLife("hours")`) with graceful static fallback for repo stats, stars, top languages, and recent repositories.
- **Interactive Portfolio UX**:
  - Global **`Ctrl / Cmd + K` Command Palette** (`cmdk`) for navigation, project search, theme switching, and quick contact actions.
  - Filterable **Projects Showcase** with search, live GitHub stars, and architectural **Case Study** modals.
  - GPU-accelerated **Motion** scroll effects: top scroll progress bar, Hero portrait parallax, animated language bars, and a scroll-drawn Experience timeline.
  - **Services** & **Work With Me** tracks tailored for Remote, Relocation (Europe & GCC), and Freelance inquiries.
- **ATS Print-to-PDF Resume (`/resume`)**: Dedicated `/resume` route generated from the same typed data source with clean `@media print` CSS for saving a recruiter-ready PDF.
- **Intent-Aware Contact & WhatsApp Integration**:
  - `react-hook-form` + `zod` validated contact form (`/api/contact`) with track selection (`Remote Role`, `Relocation (EU / GCC)`, `Freelance Project`, `General`), honeypot spam protection, and optional Resend email delivery.
  - Floating **WhatsApp Quick-Chat** launcher with pre-filled hiring/work topics and direct phone call link.
- **SEO, Branding & Social Previews**: Custom `KS` logo & favicons (`icon.svg`, `icon.png`, `apple-icon.png`), Web App Manifest (`/manifest.webmanifest`), `robots.txt`, `sitemap.xml`, `Person` + `WebSite` JSON-LD structured data, and dynamic `1200×630` OpenGraph & Twitter preview cards for both `/` and `/resume`.

---

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, Turbopack, Cache Components)
- **Language**: TypeScript 5
- **UI & Styling**: Tailwind CSS v4, shadcn/ui (`@base-ui/react`), Lucide Icons
- **Animations**: Motion (`motion/react`)
- **Forms & Validation**: React Hook Form, Zod, `@hookform/resolvers`, Sonner
- **Theming & Navigation**: `next-themes`, `cmdk`
- **Package Manager**: `pnpm`

---

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts         # Validated contact API route (optional Resend)
│   ├── resume/
│   │   ├── page.tsx                 # ATS print-to-PDF Resume / CV route
│   │   ├── opengraph-image.tsx      # Dynamic OG preview for /resume
│   │   └── twitter-image.tsx        # Dynamic Twitter preview for /resume
│   ├── globals.css                  # Theme tokens, glassmorphism, scrollbar & print CSS
│   ├── layout.tsx                   # Fonts, SEO metadata, JSON-LD, providers
│   ├── page.tsx                     # Home page composing all sections
│   ├── opengraph-image.tsx          # Dynamic OG preview for /
│   ├── twitter-image.tsx            # Dynamic Twitter preview for /
│   ├── manifest.ts                  # Web App Manifest
│   ├── robots.ts                    # robots.txt
│   └── sitemap.ts                   # sitemap.xml
├── components/
│   ├── layout/                      # Floating glass Navbar & Footer
│   ├── providers/                   # ThemeProvider, MotionConfig, CommandPaletteContext
│   ├── sections/                    # Hero, AboutBento, Projects, Skills, Experience, Services, Engagement, Contact
│   ├── ui/                          # shadcn/ui primitives
│   └── ui-custom/                   # SpotlightCard, Reveal, ScrollProgress, HeroParallax, TimelineProgress, TimezoneClock, WhatsAppFloat
├── data/                            # Single source of truth: profile, experience, projects, skills, services, engagement
├── lib/                             # GitHub cached service, Zod contact schema, OG card builder, utils
└── types/                           # Shared TypeScript interfaces
```

---

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | **Required for Contact Form** | Resend API key (`re_...`) for live email delivery from `POST /api/contact` |
| `RESEND_FROM_EMAIL` | Optional | Custom verified sender address (defaults to `Karim Shabana Portfolio <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Optional | Destination email for contact submissions (defaults to `karim.shabana.dev@gmail.com`) |
| `GITHUB_TOKEN` | Optional | Raises GitHub API rate limit from 60 to 5,000 req/hr |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for OpenGraph, sitemap, and robots (e.g. `https://karim-shabana-dev-portfolio.vercel.app`) |

#### Setting up Contact Form Emails (Resend + Vercel)
1. Create a free account at [resend.com](https://resend.com) using **`karim.shabana.dev@gmail.com`** (this allows the built-in `onboarding@resend.dev` sender to deliver directly to your Gmail without domain verification).
2. Generate an API key (`re_...`) under **API Keys**.
3. Add `RESEND_API_KEY` in **Vercel → Project Settings → Environment Variables** (and `.env.local` for local dev), then **Redeploy**.

### 3. Run Locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Quality Checks & Production Build

```bash
pnpm tsc --noEmit
pnpm lint
pnpm build
pnpm start
```

---

## Deployment

This project is ready for one-click deployment on **Vercel**:

1. Push the repository to GitHub.
2. Import it in Vercel (`pnpm` is auto-detected via `packageManager` and `pnpm-lock.yaml`).
3. Set `NEXT_PUBLIC_SITE_URL` (and optionally `GITHUB_TOKEN` / `RESEND_API_KEY`) in Vercel Environment Variables.

---

## Connect

- **Email**: [karim.shabana.dev@gmail.com](mailto:karim.shabana.dev@gmail.com)
- **Phone / WhatsApp**: [+201157975233](https://wa.me/201157975233)
- **GitHub**: [github.com/KMS74](https://github.com/KMS74)
- **LinkedIn**: [linkedin.com/in/karem-shabana](https://www.linkedin.com/in/karem-shabana/)
- **Dev.to**: [dev.to/kms74](https://dev.to/kms74)
