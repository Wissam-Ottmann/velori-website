# Claude Code Prompt — Build the Velori Website

> Copy everything below the line into Claude Code as your prompt.

---

## Project Overview

Build a complete, production-ready marketing website for **Velori** — a premium Microsoft 365 + Power Platform automation agency serving the DACH (Germany, Austria, Switzerland) Mittelstand market. The site must feel like it was designed by a top-tier European design studio, not a template.

## Tech Stack

- **Pure HTML5, CSS3, and vanilla JavaScript** (no frameworks, no build tools)
- All assets self-contained — the site must work by opening `index.html` in a browser
- Use modern CSS features: `clamp()`, CSS custom properties, `grid`, `container queries`, `scroll-snap` where appropriate
- Use the Intersection Observer API for scroll-triggered animations
- Responsive: mobile-first, flawless on all breakpoints (320px → 1440px+)
- Aim for Lighthouse scores of 95+ across all categories

## Bilingual Architecture (DE + EN)

Create **two parallel folder structures**:

```
/velori-website
├── /de/                  ← German version (default/primary)
│   ├── index.html        ← Startseite
│   ├── leistungen.html   ← Services + Pricing
│   ├── ueber-uns.html    ← About
│   ├── kontakt.html      ← Contact
│   └── impressum.html    ← Impressum + Datenschutzerklärung
├── /en/                  ← English version
│   ├── index.html        ← Homepage
│   ├── services.html     ← Services + Pricing
│   ├── about.html        ← About
│   ├── contact.html      ← Contact
│   └── legal.html        ← Legal / Privacy Policy
├── /assets/
│   ├── /css/
│   │   └── styles.css    ← Single shared stylesheet
│   ├── /js/
│   │   └── main.js       ← Single shared script file
│   ├── /img/             ← SVG icons, logo, any images
│   └── /fonts/           ← Self-hosted fonts (Inter or similar)
├── index.html            ← Root redirect to /de/ (default language)
└── 404.html
```

Each page has a language toggle in the header linking to its counterpart (e.g., `/de/index.html` ↔ `/en/index.html`). `hreflang` tags in `<head>` for SEO.

## Visual Design System

### Brand Identity

Velori's brand is **precise, calm authority** — think: the confidence of a Swiss watch brand meeting the pragmatism of German engineering.

### Color Palette (MANDATORY — use exactly these)

| Token                | Hex       | Usage                                      |
|----------------------|-----------|--------------------------------------------|
| `--color-void`       | `#080b10` | Primary background, dark sections           |
| `--color-surface`    | `#0f1319` | Card backgrounds, elevated surfaces         |
| `--color-surface-2`  | `#161b24` | Secondary surfaces, hover states            |
| `--color-border`     | `#1e2430` | Subtle borders, dividers                    |
| `--color-text`       | `#e8eaed` | Primary text on dark backgrounds            |
| `--color-text-muted` | `#8b919a` | Secondary text, labels, descriptions        |
| `--color-gold`       | `#c9a84c` | Primary accent — CTAs, highlights, links    |
| `--color-gold-hover` | `#d4b85e` | Hover state for gold elements               |
| `--color-gold-glow`  | `rgba(201,168,76,0.15)` | Glow/halo effects behind gold elements |
| `--color-azure`      | `#1e6fa3` | Secondary accent — Microsoft/tech references|
| `--color-roi-green`  | `#2ecc71` | Success states, ROI indicators, checkmarks  |

### Typography

- **Headings:** Use a refined sans-serif with character — `Inter` with tight letter-spacing (-0.02em) or `DM Sans` for headings. Weights: 600, 700.
- **Body:** `Inter` at 400/500 weight, 1.6 line-height. 16px base, scale up on larger screens.
- **Accent text:** Monospace (`JetBrains Mono` or `Fira Code`) for technical terms, code references, stats.
- **Sizing scale:** Use `clamp()` for fluid type. Hero headline should be dramatically large (clamp(2.5rem, 5vw, 4.5rem)).

### Design Principles

1. **Generous whitespace** — Let content breathe. Sections should have 120px+ vertical padding on desktop.
2. **Asymmetric layouts** — Not everything centered. Use off-grid placements, overlapping elements, and staggered content.
3. **Subtle grain/noise texture** — Add a very faint CSS noise overlay on dark backgrounds for depth (use SVG filter or CSS gradient).
4. **Gold accent restraint** — Gold is used sparingly for maximum impact: CTAs, key numbers, active states, the logo mark. Never for large areas.
5. **Glassmorphism cards** — Cards should have `backdrop-filter: blur()`, semi-transparent backgrounds, and subtle gold-tinted borders on hover.
6. **Horizontal rules with glow** — Section dividers should be thin lines that have a subtle gold glow at center, fading to transparent.
7. **No stock photos** — Use abstract SVG patterns, geometric shapes, subtle grid patterns, or icon-driven illustrations. This is a premium tech brand.

### Animations & Micro-Interactions (tasteful, not excessive)

- **Scroll-triggered reveals:** Elements fade in + translate slightly (20px up) as they enter viewport. Stagger child elements by 100ms.
- **Hover effects on cards:** Subtle scale(1.02), border glow shifts to gold, slight elevation change via box-shadow.
- **CTA buttons:** On hover — subtle gold glow expands behind button, slight translate-Y (-2px). Use `transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`.
- **Number counters:** Animate key statistics (ROI percentage, days, hours saved) counting up when scrolled into view.
- **Cursor glow (optional):** A very subtle radial gradient that follows the mouse on the hero section only.
- **Navigation:** Sticky header that becomes glass-effect (backdrop-blur) on scroll, with smooth transition.
- **Page transitions:** Smooth scroll behavior, anchor links with offset for sticky header.
- Use `prefers-reduced-motion` media query to disable animations for accessibility.

## Page-by-Page Specifications

---

### PAGE 1: Homepage (`/de/index.html` & `/en/index.html`)

**Purpose:** Immediate credibility. Communicate what Velori does, for whom, and why they're different — in under 10 seconds.

#### Section 1: Hero
- **Headline (DE):** "Ihr Microsoft 365 — endlich automatisiert."
- **Headline (EN):** "Your Microsoft 365 — finally automated."
- **Subheadline (DE):** "Wir bauen KI-gestützte Workflows auf Ihrer bestehenden Microsoft-Infrastruktur. Messbarer ROI in 90 Tagen."
- **Subheadline (EN):** "We build AI-powered workflows on your existing Microsoft infrastructure. Measurable ROI in 90 days."
- **CTA 1 (primary, gold):** "Kostenlose Erstberatung buchen" / "Book a free consultation" → links to contact page
- **CTA 2 (ghost/outline):** "Pakete & Preise ansehen" / "View packages & pricing" → links to services page
- **Visual:** Abstract animated background — subtle flowing grid lines or node-connection pattern in `--color-border` with occasional gold accent dots. NOT a static image.
- **Trust bar below hero:** Small logos/badges: "Microsoft Partner" | "DSGVO-konform" | "EU AI Act Ready" | "100% M365-nativ" — displayed as minimal pill-shaped badges.

#### Section 2: Problem → Solution
- **Layout:** Two-column. Left: the problem. Right: the solution.
- **Problem (DE):** "Die meisten Unternehmen nutzen weniger als 20% des Automatisierungspotenzials ihrer Microsoft-365-Lizenz."
- **Problem (EN):** "Most companies use less than 20% of their Microsoft 365 automation potential."
- **Solution:** Brief explanation that Velori unlocks the remaining 80% using Power Automate, Copilot Studio, and AI Agents — no additional software licenses needed.
- **Include 3 animated stat counters:** "90 Tage bis zum ROI" | "80% ungenutztes Potenzial" | "0 zusätzliche Lizenzen"

#### Section 3: How We Work (3-step process)
- **Layout:** Horizontal 3-step timeline/process flow with connecting lines
- **Step 1:** "Analyse" / "Audit" — We audit your M365 environment and identify automation opportunities. (Icon: magnifying glass)
- **Step 2:** "Umsetzung" / "Build" — We build and deploy workflows in sprints of 4-8 weeks. (Icon: code brackets)
- **Step 3:** "Betrieb" / "Operate" — We monitor, optimize, and scale your automations as a managed service. (Icon: infinity/loop)
- Each step card should glow subtly on hover.

#### Section 4: Services Overview (preview of packages)
- Show the 5 pricing tiers as compact cards in a horizontal scroll or grid:
  1. **AI Readiness Audit** — €1.900
  2. **Quick Win Sprint** — €4.900
  3. **Automation Launchpad** — €12.500 ← highlight as "Beliebtestes Paket" / "Most Popular"
  4. **Copilot Transformation** — €28.000
  5. **AI Operations Retainer** — ab €2.500/Monat
- Each card: title, one-line description, price, "Mehr erfahren →" link to services page.
- Use gold border/glow on the "Most Popular" card.

#### Section 5: Differentiators
- **Headline (DE):** "Warum Velori?"
- **Layout:** 2×3 grid of feature cards, each with an icon, title, and 1-2 sentence description:
  1. **100% Microsoft-nativ** — No Make.com, Zapier, or n8n. We build on what you already own.
  2. **Transparente Festpreise** — Published pricing. No surprise invoices. Know the cost before we start.
  3. **90-Tage-ROI-Garantie** — If you don't see measurable ROI within 90 days, we keep working for free.
  4. **DSGVO & EU AI Act** — Compliance isn't an add-on. It's built into every workflow from day one.
  5. **Managed Service** — We don't just build and leave. Ongoing monitoring, optimization, and support.
  6. **Mittelstand-Fokus** — Purpose-built for companies with 50–500 Mitarbeitern. Not enterprise. Not startup.

#### Section 6: CTA Banner
- Full-width dark section with gold accent line on top
- **Headline (DE):** "Bereit, Ihr Microsoft 365 in eine Automatisierungsmaschine zu verwandeln?"
- **CTA button:** "Kostenlose Erstberatung buchen" / "Book your free consultation"

#### Section 7: Footer
- Logo, navigation links, language toggle, legal links (Impressum, Datenschutz)
- "© 2026 Velori. Alle Rechte vorbehalten." / "© 2026 Velori. All rights reserved."
- Small badge: "Made in Germany 🇩🇪" or "DACH-based"

---

### PAGE 2: Services + Pricing (`/de/leistungen.html` & `/en/services.html`)

**Purpose:** Convert interest into action via transparent, published pricing — Velori's key differentiator.

#### Section 1: Page Hero
- **Headline (DE):** "Klare Pakete. Feste Preise. Kein Rätselraten."
- **Headline (EN):** "Clear packages. Fixed prices. No guesswork."
- **Subheadline:** Brief statement about transparency and that all prices are final, no hidden fees.

#### Section 2: Pricing Cards (THE main section)
Display 5 pricing packages as tall, elegant cards. Use a layout similar to modern SaaS pricing pages but with more visual flair:

**Card 1: AI Readiness Audit**
- Price: €1.900
- Duration: 1 Woche / 1 week
- Tag: "Einstieg" / "Entry Point"
- Includes: M365 environment scan, automation opportunity mapping, prioritized roadmap, executive summary
- CTA: "Audit buchen" / "Book audit"

**Card 2: Quick Win Sprint**
- Price: €4.900
- Duration: 4 Wochen / 4 weeks
- Tag: "Schneller Erfolg" / "Quick Win"
- Includes: 1 fully automated workflow, Power Automate implementation, testing & documentation, 30-day support
- CTA: "Sprint starten" / "Start sprint"

**Card 3: Automation Launchpad** ← HIGHLIGHTED (gold border, "Beliebtestes Paket" / "Most Popular" badge)
- Price: €12.500
- Duration: 6–8 Wochen / 6–8 weeks
- Tag: "Empfohlen" / "Recommended"
- Includes: 5 automated workflows, Copilot Studio integration, employee onboarding, 60-day support, ROI report
- CTA: "Jetzt starten" / "Get started"

**Card 4: Copilot Transformation**
- Price: €28.000
- Duration: 12 Wochen / 12 weeks
- Tag: "Enterprise" / "Full Scale"
- Includes: Full M365 Copilot rollout, custom AI agents, change management, training workshops, 90-day managed support
- CTA: "Beratung anfragen" / "Request consultation"

**Card 5: AI Operations Retainer**
- Price: ab €2.500/Monat / from €2,500/month
- Duration: Laufend / Ongoing
- Tag: "Managed Service"
- Includes: Continuous monitoring, monthly optimization sprints, new workflow development, priority support, quarterly business reviews
- CTA: "Retainer anfragen" / "Inquire about retainer"

#### Section 3: What's Included in Every Package
- A clean list/grid showing universal inclusions: DSGVO compliance, EU AI Act documentation, Microsoft-native only, dedicated project manager, documentation, knowledge transfer.

#### Section 4: FAQ Accordion
- 6-8 common questions about pricing, scope, timeline, what happens after, etc.
- Smooth accordion animation with gold accent on the active item.

#### Section 5: CTA
- "Nicht sicher, welches Paket passt? Lassen Sie uns sprechen." / "Not sure which package fits? Let's talk."
- CTA button → contact page

---

### PAGE 3: About / Über Uns (`/de/ueber-uns.html` & `/en/about.html`)

**Purpose:** Build trust and human connection. Show the person behind the brand.

#### Section 1: Page Hero
- **Headline (DE):** "Die Automatisierungsagentur für den deutschen Mittelstand."
- **Headline (EN):** "The automation agency for the German Mittelstand."

#### Section 2: Origin Story
- Space for a compelling 2-3 paragraph narrative about why Velori exists. Use placeholder text that Wissam can replace with his personal story. The placeholder should follow this arc: saw the problem (companies overpaying for tools while sitting on unused M365 potential) → decided to fix it → built Velori.

#### Section 3: Values / Principles
- 4 core values displayed as elegant cards:
  1. **Transparenz** / Transparency
  2. **Ergebnisorientierung** / Results-first
  3. **Partnerschaft** / Partnership
  4. **Datenschutz** / Data protection

#### Section 4: Microsoft Partnership & Credentials
- Microsoft Partner badge (placeholder)
- Any certifications or credentials (placeholder areas)
- Brief explanation of what being M365-native means for clients

#### Section 5: CTA
- "Lernen Sie uns kennen." / "Get to know us." → Contact page

---

### PAGE 4: Contact / Kontakt (`/de/kontakt.html` & `/en/contact.html`)

**Purpose:** Convert visitors into booked discovery calls.

#### Section 1: Page Hero
- **Headline (DE):** "Lassen Sie uns über Ihr Automatisierungspotenzial sprechen."
- **Headline (EN):** "Let's talk about your automation potential."
- **Subheadline:** "Kostenloses 20-Minuten-Gespräch. Keine Verpflichtung." / "Free 20-minute call. No obligation."

#### Section 2: Two-Column Layout
- **Left column:** Cal.com embed placeholder for booking a discovery call
  - Include a `<div id="cal-embed">` with inline styles matching the dark theme
  - Add a comment with the Cal.com embed script: `<!-- Cal.com embed: Replace with your Cal.com inline embed script -->`
  - Provide fallback: "Alternativ: Schreiben Sie uns direkt" / "Alternatively: Write to us directly"

- **Right column:** Tally form embed for direct contact
  - Include a `<div id="tally-form">` placeholder
  - Add comment: `<!-- Tally embed: Replace with your Tally form embed code -->`
  - Fallback: A simple styled HTML form with fields: Name, Email, Company, Company Size (dropdown: 1-49, 50-150, 151-500, 500+), Message, Submit button
  - Form should be beautifully styled matching the dark/gold theme

#### Section 3: What Happens Next
- Simple 3-step visual:
  1. "Sie buchen einen Termin" / "You book a call"
  2. "Wir analysieren Ihr Setup" / "We analyze your setup"
  3. "Sie erhalten einen konkreten Plan" / "You get a concrete plan"

#### Section 4: Direct Contact Info
- Email: hallo@velori.de (placeholder)
- Location: Deutschland / Germany (DACH region)
- Response time: "Antwort innerhalb von 24 Stunden" / "Response within 24 hours"

---

### PAGE 5: Legal (`/de/impressum.html` & `/en/legal.html`)

**Purpose:** German legal compliance. This is mandatory.

#### Content (German version):
- **Impressum** section with placeholder fields for:
  - Company name, address, contact, Geschäftsführer, USt-IdNr., registration details
  - Use standard German Impressum format
- **Datenschutzerklärung** section covering:
  - Responsible party (Verantwortlicher)
  - Data collection on website visit
  - Cookies notice (state: "Diese Website verwendet keine Cookies" if using cookieless analytics)
  - Tools listed: Plausible Analytics (EU-hosted, cookieless), Cal.com, Tally, Brevo
  - Rights of data subjects (Betroffenenrechte)
  - Right to complain to supervisory authority
- Use clean, readable formatting. Not a wall of text.

#### Content (English version):
- Equivalent legal/privacy page in English
- Note that German law (TMG, DSGVO) applies

---

## Global Components

### Navigation (Header)
- Sticky, becomes translucent with `backdrop-filter: blur(12px)` on scroll
- Logo on left (text logo "velori" in refined lowercase, with a subtle gold dot or mark)
- Nav links center or right: Home | Leistungen/Services | Über uns/About | Kontakt/Contact
- Language toggle: "DE | EN" — small, top-right, understated
- Mobile: Hamburger menu with full-screen overlay, smooth animation

### Footer
- 3-column layout: Brand (logo + one-liner), Navigation links, Legal links
- Bottom bar: Copyright + "Made in Germany" + language toggle
- Subtle top border with gold gradient glow

### Meta & SEO
- Proper `<title>` and `<meta description>` for every page, in the correct language
- `<html lang="de">` / `<html lang="en">`
- `<link rel="alternate" hreflang="de" href="...">` and `hreflang="en"` on every page
- Open Graph tags for social sharing
- Canonical URLs
- Semantic HTML: proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Schema.org JSON-LD for Organization and Service

### Accessibility
- WCAG 2.1 AA compliant contrast ratios (especially gold on dark — verify!)
- All interactive elements keyboard-navigable
- Proper focus styles (gold outline)
- `aria-labels` on icon-only buttons
- Skip-to-content link
- `prefers-reduced-motion` respected

### Performance
- No external dependencies (no jQuery, no Bootstrap, no CDN fonts that block render)
- Self-host fonts with `font-display: swap`
- Inline critical CSS in `<head>` if possible
- Lazy-load below-fold images
- Minify-ready code (clean, well-commented, but production-structured)

---

## Quality Bar

This website should look like it was built by a premium European design agency charging €15,000+. It should NOT look like:
- ❌ A WordPress theme
- ❌ A Bootstrap template
- ❌ A generic "dark mode SaaS" site
- ❌ Anything with stock photos of people shaking hands

It SHOULD feel like:
- ✅ Linear.app's marketing site
- ✅ Vercel.com's design quality
- ✅ Stripe.com's attention to detail
- ✅ A site that makes competitors feel insecure

Every pixel matters. Every transition should feel intentional. The gold accents should feel like luxury, not decoration.

---

## Final Deliverable

Deliver a fully functional, self-contained website that works by opening the root `index.html` in any modern browser. All files organized in the folder structure specified above. Every page fully built, both languages complete, all animations working, all responsive breakpoints polished.
