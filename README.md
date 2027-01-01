# Atharva Pawar — Developer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.5-0F172A?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-4F46E5?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-8B5CF6?logo=threedotjs&logoColor=white)](https://threejs.org/)

Personal developer portfolio (`AP — Intelligent Systems`) designed with a strictly light-theme editorial interface, featuring an interactive 3D developer workspace, real application screenshot showcases, dedicated project case studies, a grounded Groq AI assistant, and Resend contact email delivery.

## Key Features

- **AP Developer Studio (Interactive 3D Workspace):** Real-time procedural isometric Three.js / React Three Fiber workstation displaying genuine 16:10 project screenshots across **DocuMind**, **Datalyze**, **DriveGuard**, and **SUVIDHA**, synchronized with an accessible 4-project selector, pointer parallax, scroll-linked camera drift, offscreen/hidden-tab rendering pause, and a matching isometric SVG fallback.
- **Selected Work & Case Studies:** Alternating editorial showcases with 20 genuine screenshots, thumbnail galleries, and keyboard-accessible Lightbox viewers. Statically generated case-study routes at `/projects/[slug]` cover overview, problem/solution, verified workflow stages, engineering decisions, limitations, qualified evaluation metrics, and pagination.
- **Technical Expertise:** Responsive 8-category bento grid (zero fabricated skill percentages) paired with a dual-row CSS technology marquee with accessible Pause/Play and `prefers-reduced-motion` support.
- **Journey:** Academic timeline (DMCE Mumbai University & B.N. Bandodkar College), Achievements (`Confluence 2.0`, `Hack Devengers 2.0`, `Google Gemini 4 Idea Sprints`), Leadership & Open Source (`Beyond Bytes 4.0`, `ECWoC'27`, `SHAIDS`), and 5 verified PDF certificates with keyboard-accessible preview modals.
- **Global Chrome & Navigation:** Session-gated AP monogram intro preloader, frosted floating navbar with animated active-section pill, desktop fine-pointer custom cursor, `Ctrl+K` command palette, and unified Lenis + GSAP ScrollTrigger scrolling.
- **Ask AP (Grounded AI Assistant — `/api/assistant`):** Bottom-right collapsible assistant powered by Groq (`openai/gpt-oss-20b`, configurable via `GROQ_MODEL`) strictly grounded in verified public portfolio data. Includes input bounds, rate limiting, prompt-injection resistance, safe inline link rendering, and a clearly labeled deterministic portfolio search fallback when Groq is unconfigured or rate-limited.
- **Contact Form (`/api/contact`):** Two-column contact section with copy-to-clipboard email, React Hook Form + Zod client/server validation, Resend email delivery, HTML/header sanitization, honeypot spam protection, and IP rate limiting.
- **SEO & Accessibility:** Custom AP SVG favicon, dynamically generated Open Graph card, configurable `sitemap.xml` and `robots.txt`, `Person` and `SoftwareSourceCode` JSON-LD structured data, skip-to-content link, semantic landmarks, and reduced-motion alternatives.

## Featured Projects

| Project | Domain | Live Link | Source |
| :--- | :--- | :--- | :--- |
| **DocuMind** | NLP / RAG / Agentic AI | [Live App](https://documind-suite.streamlit.app/) | [GitHub](https://github.com/atharva-0605/DocuMind) |
| **Datalyze** | Data Engineering / Full-Stack AI | [Live App](https://datalyze-w8g3.onrender.com/) | [GitHub](https://github.com/atharva-0605/Datalyze) |
| **DriveGuard** | Computer Vision / Safety Systems | [Live Showcase](https://atharva-0605.github.io/DriveGuard/) | [GitHub](https://github.com/atharva-0605/safedrive-cockpit) |
| **SUVIDHA** | Multimodal AI / Industrial Web | [Live App](https://suvidha-ycbv.onrender.com/) | [GitHub](https://github.com/atharva-0605/SUVIDHA) |

## Technology Stack

- **Framework:** Next.js App Router (`16.5.3`), React `19`, TypeScript `5`, Tailwind CSS `v4`
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion, GSAP + ScrollTrigger, Lenis
- **UI & Forms:** Radix Dialog/Slot, `cmdk`, Lucide React, React Hook Form, Zod
- **Backend Integrations:** Resend (`/api/contact`), Groq REST API (`/api/assistant`)

## Repository Structure

```text
├── public/
│   ├── images/
│   │   ├── achievements/     # Public hackathon certificate assets
│   │   ├── certificates/     # 5 verified course & workshop PDFs
│   │   ├── leadership/       # Workshop photo & speaker certificate
│   │   ├── profile/          # Studio portrait
│   │   └── projects/         # 20 genuine 16:10 screenshots across 4 projects
│   └── resume/               # Public resume PDF
├── src/
│   ├── app/
│   │   ├── api/              # /api/contact (Resend) & /api/assistant (Groq)
│   │   ├── projects/[slug]/  # Static case-study routes
│   │   ├── globals.css       # Light-theme design tokens & marquee keyframes
│   │   ├── icon.svg          # Custom AP favicon
│   │   ├── layout.tsx        # Fonts, metadata & global chrome
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx          # Single-page portfolio & Person JSON-LD
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── interactive/      # Ask AP, CommandPalette, CustomCursor, Magnetic, Reveals
│   │   ├── layout/           # Navbar, Preloader, Footer, SmoothScrollProvider
│   │   ├── projects/         # ProjectShowcaseCard & CaseStudyLayout
│   │   ├── sections/         # Hero, About, Projects, Skills, Journey & Contact
│   │   ├── three/            # AP Developer Studio 3D scene, textures & SVG fallback
│   │   └── ui/               # Reusable accessible primitives
│   ├── data/                 # Centralized portfolio, projects & AI grounding data
│   ├── hooks/                # Reduced motion, active section, Ctrl+K & WebGL support
│   └── lib/                  # Motion tokens, navigation, site URL, utils & Zod schemas
├── .env.example              # Environment variable template (placeholders only)
└── next.config.ts
```

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Environment Variables

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | For email delivery | Server-side Resend API key used by `/api/contact` |
| `CONTACT_TO_EMAIL` | For email delivery | Recipient inbox for contact submissions |
| `CONTACT_FROM_EMAIL` | For email delivery | Verified Resend sender address |
| `GROQ_API_KEY` | For live AI mode | Server-side Groq API key used by `/api/assistant` |
| `GROQ_MODEL` | Optional | Groq model override (default: `openai/gpt-oss-20b`) |
| `NEXT_PUBLIC_SITE_URL` | Recommended in prod | Canonical base URL for `metadataBase`, `sitemap.xml`, and `robots.txt` (no trailing slash) |

When provider keys are omitted, `/api/contact` returns HTTP `503` directing visitors to email directly, and `/api/assistant` returns a clearly labeled deterministic portfolio search fallback. Secret `.env*` files and `private-assets/` are excluded via `.gitignore`.

## Verification Commands

```bash
npx tsc --noEmit   # TypeScript type checking
npm run lint       # ESLint verification
npm run build      # Optimized production build
npm run start      # Serve production build locally
```

## Known Technical Limitations

- **Rate limiting:** Both `/api/contact` and `/api/assistant` use per-instance in-memory rate limiting. Serverless deployments do not share memory across isolated instances, so this provides lightweight burst protection rather than distributed enforcement.
- **Resend sender verification:** Production delivery to arbitrary visitor configurations requires a verified Resend sending domain/address for `CONTACT_FROM_EMAIL`.
- **Groq free-tier TPM limits:** Rapid burst queries can trigger Groq rate limiting (`429`), in which case Ask AP switches transparently to deterministic portfolio search.
- **Upstream warnings:** `@react-three/fiber@9.8.2` internally instantiates `THREE.Clock` (deprecated in `three@0.188.0`), and `eslint@10` paired with `eslint-config-next@16.5.3` logs non-blocking npm peer dependency warnings. Neither breaks runtime, lint, or production builds.

## Author

**Atharva Pawar** — B.Tech. AI & Data Science, Datta Meghe College of Engineering, Mumbai University  
- GitHub: [@atharva-0605](https://github.com/atharva-0605)
- LinkedIn: [atharva-pawar-16819b371](https://www.linkedin.com/in/atharva-pawar-16819b371/)
- Email: atharvapawar0605@gmail.com
