# Pi Brains — Healthcare Tech Website

A modern, production-ready marketing site for **Pi Brains** — a healthcare-focused
software company building websites, custom software, and the **PiHMS** hospital
management platform.

## Tech Stack

- **Next.js 16** (App Router + Turbopack)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — scroll/hover animations
- **Three.js + React Three Fiber + Drei** — 3D hero scene
- **Lucide Icons**

## Pages

| Route | Description |
|---|---|
| `/` | Home — 3D hero, services, healthcare features, stats, testimonials, CTA |
| `/about` | Story, values, team |
| `/services` | Web, custom software, mobile, design, cloud, compliance |
| `/healthcare-solutions` | 8 healthcare modules + PiHMS highlight + compliance |
| `/portfolio` | Filterable project grid with featured case study |
| `/pricing` | Project plans + PiHMS subscription tiers + comparison table |
| `/blog` | Healthcare tech articles + newsletter |
| `/contact` | Form + contact info + FAQ |
| `/pihms` | Dedicated product page for the PiHMS platform |

## Getting Started

```bash
cd pibrains
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
pibrains/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout (fonts, nav, footer)
│   ├── page.tsx          # Home
│   ├── about/
│   ├── services/
│   ├── healthcare-solutions/
│   ├── portfolio/
│   ├── pricing/
│   ├── blog/
│   ├── contact/
│   ├── pihms/
│   └── globals.css       # Theme tokens + utilities
├── components/
│   ├── 3d/               # R3F scenes (HeroScene)
│   ├── effects/          # Reveal, SectionHeading, PageHeader, SmoothScroll
│   ├── forms/            # ContactForm
│   ├── layout/           # Navbar, Footer
│   └── sections/         # Reusable home page sections
└── lib/utils.ts          # cn() helper
```

## Brand

- **Colors**: Healthcare Blue (#0A4D8C) + Teal (#14B8A6) + neutral ink scale
- **Fonts**: Inter (body) + Plus Jakarta Sans (display)
- **Style**: Generous whitespace, soft shadows, subtle gradients, glass effects
