# N7 — Modern Banking Landing Page

A pixel-faithful, responsive frontend implementation of the **N7** Figma design ([source](https://www.figma.com/design/ktuyhOppLLgLFCZwzQCOBk/N7?node-id=24-3468)), built as a take-home for the SDE – Full Stack role.

## Stack

- **Next.js 14** (App Router) — React server components + file-based routing
- **TypeScript** (strict mode)
- **Tailwind CSS** with custom design tokens for the N7 palette/typography
- **Framer Motion** — scroll-reveal and hero animations (respects `prefers-reduced-motion`)
- **Lucide React** — icon set
- **next/image** + **next/font** (Inter) — performance optimizations

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → open http://localhost:3000

# 3. Production build
npm run build
npm run start

# 4. Quality checks
npm run lint
npm run type-check
```

Node 18.17+ required (Node 20 LTS recommended).

## Project structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout (Inter font, dark theme)
│   ├── page.tsx                 # Main marketing landing page (Frame 74)
│   ├── globals.css
│   └── app/                     # Banking app preview routes
│       ├── layout.tsx
│       ├── page.tsx             # Index showing all 5 screens
│       ├── home/page.tsx
│       ├── history/page.tsx
│       ├── notifications/page.tsx
│       ├── profile/page.tsx
│       └── transaction/page.tsx
├── components/
│   ├── ui/                      # Reusable primitives
│   │   ├── Button.tsx           # 3 variants × 2 sizes
│   │   ├── Container.tsx        # max-w-container with responsive padding
│   │   ├── SectionHeading.tsx
│   │   ├── IconBadge.tsx        # Glowing brand icon container
│   │   ├── PhoneFrame.tsx       # iPhone-style frame for app previews
│   │   └── Reveal.tsx           # Scroll-triggered fade-up animation
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky, scroll-aware, mobile sheet menu
│   │   └── Footer.tsx           # 4-column links + big N7 watermark
│   ├── sections/                # 1 file per landing-page section
│   │   ├── Hero.tsx
│   │   ├── TrustedBy.tsx        # Auto-scrolling logo marquee
│   │   ├── Solutions.tsx        # 5-card solutions grid
│   │   ├── CloudBanking.tsx
│   │   ├── Features.tsx         # 9-item "What you will get" grid
│   │   ├── DigitalBanking.tsx   # 3-phone showcase
│   │   ├── PaperlessCTA.tsx     # Reusable gradient CTA banner
│   │   ├── Resources.tsx
│   │   └── CaseStudies.tsx
│   ├── app-screens/             # Shared between landing showcase + /app routes
│   │   ├── AppChrome.tsx        # Status bar + bottom tabs
│   │   ├── HomeScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── TransactionScreen.tsx
│   └── illustrations/
│       └── DashboardMock.tsx    # SVG dashboard mockup
├── lib/
│   ├── cn.ts                    # clsx wrapper
│   └── data.ts                  # All copy + nav/footer/feature data
└── ...config files
```

## Design system

All visual tokens live in **`tailwind.config.ts`** so they're easy to adjust:

| Token        | Value                                      |
| ------------ | ------------------------------------------ |
| `bg / ink-950` | `#05060A` — page background              |
| `brand-500`  | `#1C66FF` — primary blue / CTAs            |
| `sky-500`    | `#1DC1FF` — secondary blue / accents       |
| `font-display` | Inter (variable, swap)                   |
| `max-w-container` | 1280px (matches the 1440 Figma grid with breathing room) |
| `animation.marquee` | 40s linear infinite logo strip      |
| `animation.fade-up` | 0.7s ease-out scroll-reveal         |

## Responsiveness

Built mobile-first against Tailwind's default breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280):

- **Mobile** (< 640px) — single column, full-bleed cards, hamburger menu, stacked phone mockups
- **Tablet** (640–1024px) — 2-column grids, side-by-side hero
- **Desktop** (≥ 1024px) — full 12-column layout matching the 1440 Figma design

Verified visually at 360px, 480px, 768px, 1024px, 1280px, and 1440px widths.

## Performance notes

- **App Router** server components by default — only `Navbar`, `Hero`, and `Reveal` are client components.
- `next/image` with `priority` on the hero image and proper `sizes` attributes elsewhere.
- `next/font` with `display: swap` to avoid FOIT.
- Framer Motion `whileInView` with `once: true` so reveal animations don't re-run.
- Tailwind purges unused classes at build time → minimal CSS payload.
- No external CSS frameworks beyond Tailwind; dashboard mockups are inline SVG.

## What's where in the design

| Figma | Implementation |
| --- | --- |
| `Frame 74` (the 1440×9560 landing) | `src/app/page.tsx` — composes all sections |
| Mobile app screens (Home, History, Notifications, Profile, Transaction) | `src/components/app-screens/*` + routes at `/app/*` |

## Assets

The Figma file uses photo assets (woman holding a card, dashboard screenshots) that are not exported with the public link. I substituted:

- **Hero photo** → a royalty-free Unsplash photo with matching composition (`next.config.mjs` whitelists Unsplash)
- **Dashboard images** → an inline SVG dashboard mockup (`DashboardMock.tsx`) that mimics the CB7 weekly summary
- **Case study artwork** → CSS-styled placeholders using the N7 brand palette

To swap in the real exports later: drop them into `public/` and replace the `<Image src>` paths in `Hero.tsx` / `CloudBanking.tsx`.

## Deploy to Vercel

```bash
# Option A — Vercel CLI
npm i -g vercel
vercel
# follow prompts; "n7-website" → next.js framework auto-detected

# Option B — GitHub + Vercel dashboard
1. git init && git add . && git commit -m "Initial N7 implementation"
2. gh repo create n7-website --public --source=. --push
3. Visit vercel.com/new → import the repo → Deploy
```

No environment variables are required.

## Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`, `<article>`).
- Keyboard-reachable nav and CTAs with visible `:focus-visible` ring.
- `aria-label` on the mobile menu toggle, `aria-hidden` on decorative glow layers.
- Color contrast for body text meets WCAG AA against the dark background.
- `prefers-reduced-motion` honored in `Reveal` (animations turn off).

## Trade-offs I made for the EOD-tomorrow deadline

- Used stock + procedurally-built placeholders rather than waiting for asset exports.
- Did not wire up a real form submit on Request Demo — the buttons scroll to the CTA section.
- Resources/Case Studies pull from a hardcoded `data.ts` rather than CMS — easy to swap later.
- Mobile app routes use the same components as the landing phone mockups (DRY) rather than building two sets.

Given more time I'd: do a real Figma export pass for true pixel parity, add a `/blog` route with MDX, wire a contact form to a serverless endpoint, and write Playwright snapshot tests against each breakpoint.
