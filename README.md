<div align="center">
  <img src="public/assets/aistudio/logo_38347d0f.png" alt="Callora Logo" width="88" height="88" />
  <h1>Callora</h1>
  <p><strong>Smarter Business. Better Operations.</strong></p>
  <p>
    Enterprise digital experience and business solutions platform for <strong>Staff Augmentation</strong>,
    <strong>AI &amp; Automation</strong>, <strong>Digital Solutions</strong>, <strong>Hiring Solutions</strong>,
    <strong>Tech &amp; Development</strong>, <strong>Digital Marketing</strong>, and <strong>BPO &amp; Customer Operations</strong>.
  </p>
  <p>
    <a href="https://callora.co.in"><strong>Live Website: callora.co.in</strong></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19.0-2563EB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-7.0-1D4ED8?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8.3-0EA5E9?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Three.js-0.187-0F172A?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/GSAP-3.15-15803D?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
    <img src="https://img.shields.io/badge/Express-4.21-334155?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/Google_Gemini-API-2563EB?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini API" />
  </p>
</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Our Services](#our-services)
- [Key Features](#key-features)
- [Website Preview](#website-preview)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Gemini AI Chatbot](#gemini-ai-chatbot)
- [Deployment](#deployment)
- [Performance and SEO](#performance-and-seo)
- [Contact Information](#contact-information)
- [License and Ownership](#license-and-ownership)

---

## Project Overview

**Callora** is a modern full-stack web platform built to showcase and support Callora's integrated business solutions across **staff augmentation, artificial intelligence, technology development, digital transformation, growth marketing, and customer operations**.

Rather than presenting static marketing brochures, the website combines a continuous **Three.js / React Three Fiber** 3D spatial backdrop on the homepage, dedicated enterprise landing pages for all seven services (featuring sticky scroll-driven 3D capability sculptures), an interactive **3D Operations Telemetry Dashboard**, and direct client conversion channels:

- **Dedicated Service Landing Pages (`/services/:slug`)**: Individual routes with cinematic hero banners, scroll-linked capability showcases, alternating case studies, interactive delivery timelines, and service-specific FAQs.
- **Conversational AI & Live Voice Concierge**: Server-backed Google Gemini text chat and real-time Gemini Live WebSocket audio consultation supporting both English and Hinglish.
- **Direct Business Inquiries & Scheduling**: Pre-filled WhatsApp Business routing, validated consultation appointment booking (`/appointment?service=...`), and general contact inquiries (`/contact`).

---

## Our Services

Callora organizes its offerings in primary order across navigation, forms, 3D scenes, chatbots, and metadata:

1. **Staff Augmentation** *(Primary Service)* — Extend your existing teams with pre-vetted IT and non-IT professionals across dedicated development teams, remote workforce solutions, contract-based staffing, and project-based resource allocation without traditional full-time recruitment overhead.
2. **AI & Automation** — Production generative AI agents, bilingual conversational chatbots, intelligent workflow automation, natural language processing, document parsing, predictive analytics, and API orchestration.
3. **Digital Solutions** — End-to-end digital transformation, self-service customer and business portals, cloud-based workflows, business process digitization, enterprise integration, and legacy modernization.
4. **Hiring Solutions** — Structured technical and non-technical recruitment covering proactive talent sourcing, competency screening, dedicated recruitment support, and interview coordination.
5. **Tech & Development** — Full-stack TypeScript web platforms, mobile applications, SaaS product engineering, custom software, resilient backend APIs, interactive 3D web experiences, and ongoing technical maintenance.
6. **Digital Marketing** — Technical SEO, social media marketing, paid advertising, content strategy, lead generation, conversion optimization, and performance analytics aligned to pipeline growth.
7. **BPO & Customer Operations** — Voice and non-voice customer service desks, email and live chat support, back-office operations, data processing, technical support escalation, and multichannel operations governance.

---

## Key Features

### Implemented Features

- **Premium Light-Themed UI**: Consistent alabaster (`#FFFFFF` / `#F8FBFF`), deep navy (`#0F172A`), brand cobalt (`#2563EB`), and cyan (`#06B6D4`) design system with `Plus Jakarta Sans`, `Manrope`, and `JetBrains Mono` typography.
- **Interactive 3D Visual Elements**: Continuous scroll-choreographed 3D ecosystem world (`CalloraWorldCanvas`), 7-pillar interactive 3D telemetry dashboard (`Dashboard3DWidgetCanvas`), and 7 bespoke service capability sculptures (`ServiceDetail3DCanvas`).
- **Cinematic Scroll-Driven Animations**: GSAP `ScrollTrigger` chapter progress on the homepage paired with `motion/react` scroll parallax, image reveals, and directional section transitions.
- **Smooth Page Transitions & Animated Navbar**: `AnimatePresence` route transitions with blur/elevation motion, travelling active-pill navbar indicators, desktop 7-service dropdown menu, and mobile accordion navigation.
- **Dedicated Service Detail Pages**: Complete 10-section landing pages at `/services/<slug>` for all seven services, including sticky 55%/45% 3D capabilities, interactive timelines, Why Callora cards, and related deployments.
- **Interactive 7-Product Live Software Showcase**: Embedded live browser viewer, 7 bespoke identity bento cards (`Meridian CRM`, `Lumen`, `Maison Nord`, `Calm`, `Stratus Console`, `Aurelia Estates`, `Ledger ERP`), and proprietary product cards (`CALFIT`, `DocuSense`) integrated into Homepage, Projects, and `/showcase`.
- **Animated Project Showcase Popups**: Perspective 3D-tilting project cards (`DimensionalProjectCard`) opening a portal-rendered `ProjectDetailModal` with origin-aware spring motion and keyboard focus trapping.
- **Gemini-Powered AI Chatbot & Live Voice**: Server-proxied text chat (`/api/chat`) and bidirectional WebSocket audio streaming (`/api/live`) via `AIConciergeDrawer`.
- **WhatsApp Business Integration**: Floating interactive WhatsApp preview widget (`WhatsAppChatWidget`) with 7 service-aligned quick replies plus contextual `wa.me/918085890496` links on contact and service pages.
- **Appointment Booking & Inquiry Forms**: Validated booking (`/appointment`) with `?service=` preselection and contact forms (`/contact`) backed by Express REST endpoints (`/api/appointments`, `/api/inquiries`).
- **Interactive FAQ Accordions**: Accessible keyboard-navigable accordions with 6 service-specific Q&As per service (42 unique FAQs across all 7 services).
- **Responsive Mobile & Desktop Layouts**: Fluid grids across mobile, tablet, laptop, and desktop viewports with `overflow-x: clip` horizontal-scroll prevention.
- **SEO & Performance Optimization**: Per-route titles, meta descriptions, canonical URLs, JSON-LD structured data (`ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage`), `sitemap.xml`, `robots.txt`, lazy-loaded 3D components, software-WebGL detection, and `prefers-reduced-motion` support.

### Planned / Under Development

- **Managed Database Persistence**: Replacing the local file-backed `.data/callora-store.json` store with a managed production database for multi-instance deployments.
- **Admin Operations Console**: Authenticated internal view for managing incoming appointments and inquiry records directly in the browser.
- **Live Browser Screenshot Captures**: Populating `docs/screenshots/` with up-to-date desktop and mobile captures of all redesigned service detail routes.

---

## Website Preview

Preview captures are organized under the recommended `docs/screenshots/` structure (see [`docs/screenshots/README.md`](docs/screenshots/README.md) for viewport and route capture instructions):

```text
docs/
└── screenshots/
    ├── README.md                 # Screenshot capture checklist & viewports
    ├── homepage.png              # Interactive 3D hero & scroll chapters (/)
    ├── services-section.png      # Seven-service matrix (/services)
    ├── staff-augmentation.png    # Staff Augmentation detail & sticky 3D (/services/staff-augmentation)
    ├── ai-automation.png         # AI & Automation detail page (/services/ai-automation)
    ├── project-showcase.png      # Featured projects & 3D modal (/projects)
    ├── ai-chatbot.png            # Callora AI Concierge & WhatsApp widgets
    └── mobile-view.png           # Mobile navigation & responsive layout (390px)
```

> **Note:** Screenshot image files are not yet committed in `docs/screenshots/` so no broken image references are embedded here. Add the PNG/WebP captures listed above and embed them as standard Markdown previews once captured.

---

## Technology Stack

| Layer | Technologies Used |
| --- | --- |
| **Frontend** | React 19 (`19.0.1`), TypeScript (`~7.0.2`), Vite (`^8.3.0`), Lucide React (`^0.546.0`) |
| **Backend** | Node.js, Express (`^4.21.2`), `ws` WebSocket Server (`^8.23.0`), `tsx` (`^4.21.0`), `dotenv` (`^17.2.3`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite` `^4.3.3`), CSS custom properties, Google Fonts (`Plus Jakarta Sans`, `Manrope`, `JetBrains Mono`) |
| **Animation** | `motion` (`^12.23.24` / Framer Motion), GSAP (`^3.15.1`) + `ScrollTrigger` |
| **3D Rendering** | Three.js (`^0.187.0`), React Three Fiber (`^9.8.2`), `@react-three/drei` (`^10.7.9`) |
| **Artificial Intelligence** | `@google/genai` (`^3.6.1`) — Gemini Flash text chat (`gemini-3.8-flash` fallback chain) & Gemini Live voice (`gemini-3.8-live`) |
| **API Integration** | Express REST endpoints (`/api/health`, `/api/telemetry`, `/api/appointments`, `/api/inquiries`, `/api/chat`), WebSocket (`/api/live`), WhatsApp `wa.me` deep links |
| **Deployment** | Express SPA + API production server (`NODE_ENV=production node server.ts`), static SPA build via Vite (`dist/`) |
| **Version Control** | Git & GitHub (`https://github.com/abhijeetbeep/callora.git`) |

---

## Project Architecture

Callora runs as a unified TypeScript client-server application. In development, `server.ts` mounts Vite in middleware mode alongside Express APIs and WebSocket upgrades; in production, it serves the compiled `dist/` bundle directly while keeping Gemini API keys and rate limiting strictly on the server.

```mermaid
flowchart LR
  User["Visitor Browser"] --> SPA["React 19 + Vite SPA"]

  subgraph UI["Frontend Modules"]
    SPA --> Nav["Navbar & Footer"]
    SPA --> Home["HomePage + 3D World"]
    SPA --> Services["Services Grid & /services/:slug"]
    SPA --> Forms["Appointment & Contact Forms"]
    SPA --> AIUI["AIConciergeDrawer"]
    SPA --> WA["WhatsAppChatWidget"]
  end

  Services --> Three["Three.js / R3F Scenes + GSAP + Motion"]
  WA -->|"Prefilled wa.me URL"| WhatsApp["WhatsApp (+91 80858 90496)"]

  Forms -->|"POST /api/appointments & /api/inquiries"| Server["Express + WebSocket Server (server.ts)"]
  Home -->|"GET /api/telemetry"| Server
  AIUI -->|"POST /api/chat"| Server
  AIUI <-->|"WS /api/live (PCM16 Audio)"| Server

  Server --> Store[".data/callora-store.json"]
  Server -->|"GEMINI_API_KEY (Server-Side)"| Gemini["Google Gemini API (@google/genai)"]
```

---

## Folder Structure

```text
callora/
├── docs/
│   └── screenshots/              # Recommended directory for UI preview captures
├── public/
│   ├── assets/aistudio/          # Brand logo asset (logo_38347d0f.png)
│   ├── showcase/                 # 7 self-contained live product demos & UI toolkit
│   ├── apple-touch-icon.png      # iOS home screen icon
│   ├── favicon*.png / .ico       # Browser favicons
│   ├── robots.txt                # Search engine crawl directives
│   └── sitemap.xml               # Canonical URLs including all 7 service routes
├── src/
│   ├── assets/images/            # Verified project photography & service hero/SVG visuals
│   ├── components/
│   │   ├── service-detail/       # Modular sections for /services/:slug landing pages
│   │   ├── AIConciergeDrawer.tsx # Gemini text chat & live voice consultation drawer
│   │   ├── DimensionalProjectCard.tsx # 3D tilt project preview card
│   │   ├── Footer.tsx            # Global footer with 7-service links & WhatsApp
│   │   ├── LiveProductShowcaseSection.tsx # Live 7-demo browser viewer, bento & product labs
│   │   ├── Navbar.tsx            # Animated header, 7-service dropdown & mobile drawer
│   │   ├── ProjectDetailModal.tsx# Accessible modal with origin-aware spring animation
│   │   ├── SceneContainer.tsx    # Shared R3F canvas, lighting rig & software-GL pacer
│   │   ├── ServiceCard.tsx       # Animated service card with Primary highlighting
│   │   └── WhatsAppChatWidget.tsx# Interactive WhatsApp preview & quick replies
│   ├── data/
│   │   ├── calloraData.ts        # Core 7-service definitions, process stages & projects
│   │   ├── serviceDetailsData.ts # Rich copy, capabilities, use cases, timelines & FAQs
│   │   ├── serviceDetailsTypes.ts# TypeScript interfaces for service detail pages
│   │   └── showcaseData.ts       # Metadata for 7 live product demos & product labs
│   ├── pages/
│   │   ├── HomePage.tsx          # 7-chapter interactive 3D scroll experience
│   │   ├── ServicesPage.tsx      # 7-service matrix & /services/:slug dispatcher
│   │   ├── AboutPage.tsx         # Company philosophy, process & 7-pillar overview
│   │   ├── ProjectsPage.tsx      # Filterable Callora case studies & live demos
│   │   ├── ShowcasePage.tsx      # Dedicated /showcase page for live interactive demos
│   │   ├── DashboardPage.tsx     # Live 3D operational telemetry dashboard
│   │   ├── AppointmentPage.tsx   # Consultation scheduling with service preselection
│   │   └── ContactPage.tsx       # Direct inquiry form, channels & WhatsApp card
│   ├── three/
│   │   ├── assemblies.ts         # Homepage 3D orb, 7 service nodes & ecosystem geometry
│   │   ├── CalloraWorldCanvas.tsx# Persistent scroll-driven 3D world canvas
│   │   ├── Dashboard3DWidgetCanvas.tsx # 7-tower 3D telemetry chart canvas
│   │   ├── materials.ts          # Shared PBR materials & software-GL detection
│   │   └── serviceScenes.ts      # 7 bespoke Three.js sculptures for service pages
│   ├── utils/
│   │   ├── chatHelpers.ts        # Message sanitization & sliding-window rate limiter
│   │   ├── sceneMath.ts          # Scroll interpolation, 3D math & form validation
│   │   ├── seo.ts                # Per-route metadata, canonicals & JSON-LD manager
│   │   ├── whatsapp.ts           # Quick replies & URL-encoded wa.me link builders
│   │   └── *.test.ts             # Node native test suites (13 unit tests)
│   ├── App.tsx                   # Client-side router, AnimatePresence & global widgets
│   ├── index.css                 # Tailwind v4 theme tokens & reduced-motion rules
│   └── main.tsx                  # React root entry point
├── .env.example                  # Safe environment variable template
├── .gitignore                    # Excludes node_modules, dist, build, and .env files
├── index.html                    # HTML shell, fonts & base ProfessionalService JSON-LD
├── metadata.json                 # Application metadata & microphone frame permissions
├── package.json                  # Project scripts & dependencies
├── server.ts                     # Express API, Gemini chat/live proxy & Vite/SPA host
├── tsconfig.json                 # TypeScript configuration
└── vite.config.ts                # Vite configuration & asset copy plugin
```

---

## Getting Started

### Prerequisites

- **Node.js `>= 22.18` (tested on `v24.x`)** — required for running `server.ts` natively with `node server.ts` in production and executing `.ts` test files via `node --test`.
- **npm** (or Bun, matching `bun.lock`)
- A valid **Google Gemini API Key** (for AI chat and Live Voice endpoints)

### Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/abhijeetbeep/callora.git
   cd callora
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and replace `YOUR_GEMINI_API_KEY` with your real Gemini API key.

4. **Start the local development server**

   ```bash
   npm run dev
   ```

   The combined Express API + Vite dev server starts at `http://localhost:3000`.

5. **Run verification scripts**

   ```bash
   npm run lint   # TypeScript type checking (tsc --noEmit)
   npm test       # Unit tests via Node test runner
   ```

6. **Create and preview a production build**

   ```bash
   npm run build   # Builds optimized static client assets into dist/
   npm run preview # Previews the Vite static build locally
   ```

   To run the full production Express + static + WebSocket server:

   ```bash
   NODE_ENV=production npm start
   ```

---

## Environment Variables

Configure runtime variables in `.env` or `.env.local` (never commit real secrets). Template placeholders are provided in [`.env.example`](.env.example):

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="callora.co.in"
```

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes (for AI chat/voice) | Server-side API key used exclusively inside `server.ts` for `@google/genai`. Placeholder values are automatically rejected with HTTP `503`. |
| `APP_URL` | Optional | Hosting domain identifier (`callora.co.in`). |
| `PORT` | Optional | Port bound by `server.ts` (defaults to `3000`). |
| `NODE_ENV` | Optional | Set to `production` to serve compiled `dist/` files instead of Vite dev middleware. |
| `DISABLE_HMR` | Optional | Set to `true` to disable Vite HMR file watching in automated environments. |

**Security Practices Implemented:**

- `.env` and `.env*` files (except `.env.example`) are excluded via [`.gitignore`](.gitignore).
- `GEMINI_API_KEY` is never exposed to client bundles (`VITE_*` prefixes are not used for credentials); all Gemini REST and WebSocket traffic passes through `server.ts`.

---

## Gemini AI Chatbot

Callora's AI Assistant ([`AIConciergeDrawer.tsx`](src/components/AIConciergeDrawer.tsx) + [`server.ts`](server.ts)) provides both text chat and real-time voice consultation:

- **Google Gemini Integration**:
  - Text Chat (`POST /api/chat`) uses `@google/genai` with `gemini-3.8-flash` and automatic transient failover across `gemini-3.5-flash-lite`, `gemini-3.5-flash`, and `gemini-3.7-flash`.
  - Live Voice (`WS /api/live`) bridges browser microphone PCM audio (`16 kHz` input / `24 kHz` output) to `gemini-3.8-live` with live input/output speech transcription.
- **System Instructions**: `CALLORA_SYSTEM_INSTRUCTION` grounds the assistant on Callora's verified contact details, Bhopal/Indore/pan-India coverage, all seven services in primary order (including Staff Augmentation vs. Hiring Solutions differentiation), bilingual **English and Hinglish** adaptation, and strict rules prohibiting invented pricing, timelines, or guarantees.
- **Lead Generation & WhatsApp Handoff**: When visitors express interest in a service, the assistant politely invites them to share their name, business name, required service, and contact details, and provides a direct WhatsApp connect link (`https://wa.me/918085890496`) alongside the drawer's persistent WhatsApp CTA strip.
- **Validation & Security**:
  - `sanitizeChatHistory()` strips leading greeting turns, normalizes alternating roles, caps history at `30` messages, and enforces a `2000`-character limit per message.
  - `SlidingWindowRateLimiter` limits `POST /api/chat` to `20` requests per minute per client IP with `Retry-After` responses on `429`.
  - Upstream Gemini errors are mapped cleanly to safe client messages without leaking server secrets or stack traces.

---

## Deployment

### Full-Stack Node.js Deployment (Recommended for All Features)

Because `server.ts` serves the compiled SPA (`dist/`), REST APIs (`/api/chat`, `/api/appointments`, `/api/inquiries`, `/api/telemetry`), and the `/api/live` WebSocket endpoint in one process, deploy to any persistent Node.js host (such as Google Cloud Run, Render, Railway, or a Node VPS):

1. Set **Build Command**: `npm install && npm run build`
2. Set **Start Command**: `NODE_ENV=production npm start`
3. Configure environment variable `GEMINI_API_KEY` in the platform's secrets manager.
4. Point custom domain `callora.co.in` DNS records to your service.

### Vercel Deployment Notes (Static SPA)

If deploying the frontend via **Vercel**:

1. Import the GitHub repository (`abhijeetbeep/callora`) in the Vercel dashboard.
2. Set **Framework Preset** to `Vite`, **Build Command** to `npm run build`, and **Output Directory** to `dist`.
3. Configure `GEMINI_API_KEY` and `APP_URL=callora.co.in` under **Project Settings → Environment Variables**.
4. Configure SPA fallback rewrites to `/index.html` for client-side routes (`/services/*`, `/appointment`, `/contact`, etc.), and attach `callora.co.in` under **Domains**.
5. **Important Architecture Note:** Vercel static hosting does not run the standalone `server.ts` Express/WebSocket server out of the box—if you deploy the frontend on Vercel, either proxy `/api/*` to a Node host running `server.ts` or adapt the REST endpoints separately (note that WebSocket connections on `/api/live` require a persistent WebSocket-capable backend).

---

## Performance and SEO

- **Code Splitting & Lazy Loading**: Heavy Three.js service capability scenes load dynamically via `React.lazy()` and `<Suspense>` (`ServiceDetail3DCanvas` splits into its own chunk during `vite build`), while below-the-fold images use `loading="lazy"` and `decoding="async"`.
- **3D & Motion Optimization**: `detectSoftwareGl()` checks WebGL capability (disabling transmission/shadows and pacing frames via `SoftwareGlPacer` when software rendering is active), `ServiceDetail3DCanvas` renders a clean static fallback on low-core devices (`hardwareConcurrency <= 2`) or software GL, and both CSS (`@media (prefers-reduced-motion: reduce)`) and `MotionConfig reducedMotion="user"` respect reduced-motion preferences.
- **Asset Strategy**: Bespoke architectural SVGs alongside high-resolution hero photography, plus automatic `src/assets/` bundling via `vite.config.ts`.
- **SEO & Accessibility**:
  - Dynamic `<title>`, `<meta name="description">`, Open Graph tags, and canonical `<link rel="canonical">` updated per route via `src/utils/seo.ts`.
  - JSON-LD schemas for `ProfessionalService` (`OfferCatalog` of all 7 services in `index.html`) plus dynamic `Service`, `BreadcrumbList`, and `FAQPage` schemas on every `/services/:slug` page.
  - Complete [`public/sitemap.xml`](public/sitemap.xml) and [`public/robots.txt`](public/robots.txt).
  - Semantic heading hierarchy (`H1` → `H2` → `H3`), descriptive `alt` attributes, focus-visible indicators, keyboard-accessible FAQ accordions, and modal focus trapping.

---

## Contact Information

- **Company:** Callora
- **Website:** https://callora.co.in
- **Email:** [hellocallora.ai@gmail.com](mailto:hellocallora.ai@gmail.com)
- **WhatsApp:** [+91 80858 90496](https://wa.me/918085890496)
- **Business Locations:** Bhopal and Indore, Madhya Pradesh, India

---

## License and Ownership

No `LICENSE` file is currently present in this repository. All source code, branding, visuals, and content remain the proprietary property of **Callora**. Any reproduction, redistribution, or commercial licensing permissions are strictly subject to the repository owner's explicit approval.

---

<div align="center">
  <p><strong>CALLORA</strong></p>
  <p>Smarter Business. Better Operations.</p>
  <p><em>Built to connect talent, technology and business growth.</em></p>
</div>
