# Abdullah Wagih — AI Engineer Portfolio

A production Next.js 14 (App Router) portfolio built for Abdullah Wagih Ibrahim: AI Engineer
and AI Instructor.

## What's new in v3

- **Engineer / Instructor switch** in the header. One site, two readings: the hero, accent
  color (jade for engineering, chalk amber for teaching), CV download, and section order all
  change. The choice is remembered and shareable as `?mode=instructor`.
- **Live architecture hero.** The hero shows how his systems are built (Sources, Retrieval,
  Routing, Agents, Review) or, in instructor mode, how his courses are built (Concept, Lab,
  Project, Mentoring, Challenge). It steps through on its own and links each stage to the
  projects that use it. Keyboard accessible; still under reduced motion.
- **Ask my portfolio.** A chatbot that answers only from this site's content, with numbered
  sources, plus an "Under the hood" panel showing retrieval, model, latency, and cost for
  every answer. Runs without any key (it quotes the retrieved passages directly); add
  `OPENAI_API_KEY` to get written answers.
- **Content:** UMRANY (Syntech) added as the first case study; Rubix and Syntech shown as
  current roles; 1000+ learners; publication DOI, volume, and issue; Teaching CV published.
- **Type:** IBM Plex Sans and IBM Plex Mono, self-hosted through `@fontsource` (no Google
  Fonts request at build or run time).

---

## 1. Getting Started

```bash
npm install
cp .env.example .env.local   # then edit values as needed
npm run dev
```

Visit `http://localhost:3000`.

### Scripts

| Command           | What it does                              |
| ------------------ | ------------------------------------------ |
| `npm run dev`       | Local dev server with hot reload           |
| `npm run build`     | Production build (also runs lint + types)  |
| `npm run start`     | Serve the production build locally         |
| `npm run lint`      | ESLint (Next.js core-web-vitals config)    |
| `npm run typecheck` | TypeScript, no emit                        |

---

## 2. Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel: **New Project → Import** the repository. Framework preset
   auto-detects as Next.js — no changes needed.
3. Add environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` — your real production domain, e.g. `https://abdullahwagih.com`
   - Contact form email delivery (optional, pick one — see §3 for full setup steps):
     - `GMAIL_USER` + `GMAIL_APP_PASSWORD` — works immediately, no domain needed, **or**
     - `RESEND_API_KEY` (+ verified domain) — more "branded" but requires DNS setup
   - `CONTACT_TO_EMAIL` — optional, defaults to `abdullawagih1@gmail.com`
   - `OPENAI_API_KEY` — optional, turns on written answers in "Ask my portfolio" (see §3)
4. Deploy. Vercel will run `npm run build` automatically.

---

## 3. Environment Variables

See `.env.example`. Copy it to `.env.local` for local development.

| Variable               | Required | Purpose                                                        |
| ----------------------- | -------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Yes (prod) | Canonical URL, sitemap, Open Graph metadata                    |
| `GMAIL_USER`            | No       | Gmail address to send contact-form emails from (Option A below)  |
| `GMAIL_APP_PASSWORD`    | No       | Gmail App Password for that address (**not** your normal password) |
| `RESEND_API_KEY`        | No       | Enables email delivery via Resend instead of Gmail (Option B)   |
| `EMAIL_FROM`            | No       | Custom "From" address for Resend — only once its domain is verified |
| `CONTACT_TO_EMAIL`      | No       | Overrides the inbox contact-form submissions are delivered to    |
| `OPENAI_API_KEY`        | No       | Lets "Ask my portfolio" write answers with an OpenAI model. Without it, answers quote the retrieved passages |
| `OPENAI_MODEL`          | No       | Model for the chatbot. Defaults to `gpt-6-luna` (the cheapest)   |
| `OPENAI_PRICE_INPUT`    | No       | USD per 1M input tokens, for the cost shown in "Under the hood". Only needed for a model the code doesn't know |
| `OPENAI_PRICE_OUTPUT`   | No       | USD per 1M output tokens, same purpose                           |

### "Ask my portfolio" (`/api/ask`)

How an answer is made:

1. **Retrieve.** `src/lib/knowledge.ts` turns the files in `src/content/` into about 37
   passages (one overview and one design passage per project, each role, teaching,
   hackathons, the publication, skills). A question is matched against them with BM25
   keyword search plus a small synonym list. The best 4 passages are kept. Editing content
   updates the chatbot on the next deploy; there is no separate index to rebuild.
2. **Generate.** With `OPENAI_API_KEY` set, the passages and the question go to the OpenAI
   Responses API with instructions to answer only from them, cite `[1]`, `[2]`, and stay
   under 110 words. `store: false`, 15-second timeout. If the call fails, the answer falls
   back to quoting the passages.
3. **Trace.** The response includes timings, token counts, and cost, which the
   "Under the hood" panel displays.

Limits: questions of 3–400 characters, request bodies up to 4 KB, 6 questions per minute
and 40 per day per visitor (best-effort, in memory per server instance). Obvious attempts to
override the instructions are answered without calling the model. Answers are rendered as
text only, never as HTML.

To add the key on Vercel: Project → Settings → Environment Variables → add
`OPENAI_API_KEY` for Production → redeploy. Set a monthly spend limit on the OpenAI
account as well; with the default model a typical answer costs a small fraction of a cent.

Without any email provider configured, the contact form still validates
input correctly but tells the visitor email delivery isn't set up yet and
offers a `mailto:` fallback button — it never silently pretends a message
was sent. `src/lib/email.ts` picks whichever provider is configured; if both
are set, Gmail takes priority.

### Option A — Gmail SMTP (recommended if you don't have a domain)

Works immediately, no domain or DNS setup required. Emails arrive "from"
your own Gmail address.

1. Enable **2-Step Verification** on the Google account, if not already on:
   <https://myaccount.google.com/security>
2. Generate an App Password (type: Mail) at
   <https://myaccount.google.com/apppasswords>
3. Set `GMAIL_USER` to the Gmail address and `GMAIL_APP_PASSWORD` to the
   16-character app password (not the regular account password).

### Option B — Resend

More "branded" long-term, but **requires a verified sending domain**.
Resend's shared `onboarding@resend.dev` test address is heavily restricted
and will fail for most recipients — don't rely on it beyond a first smoke test.

1. Create a free account at <https://resend.com>.
2. Get an API key from the dashboard and set `RESEND_API_KEY`.
3. Go to **Domains → Add Domain**, add a domain or subdomain you own (a
   subdomain like `mail.yourdomain.com` works fine if you don't want to touch
   your main domain).
4. Add the DNS records Resend gives you (SPF/TXT, DKIM, sometimes MX) at your
   domain provider (Cloudflare, Namecheap, GoDaddy, etc.), then click
   **Verify** in Resend. This can take a few minutes to an hour.
5. Once the domain shows **Verified**, set `EMAIL_FROM` to an address on
   that domain, e.g. `EMAIL_FROM="Abdullah Wagih <contact@yourdomain.com>"`.

Both providers have a request timeout (8–10s) built in, so a network hiccup
fails fast with a clear error message instead of leaving the visitor staring
at an infinite spinner.

---

## 4. Project Structure

```
src/
  app/                  Routes (App Router)
    page.tsx             Homepage (hero, Ask my portfolio, then sections ordered by mode)
    api/ask/route.ts     Chatbot endpoint: retrieval, optional OpenAI call, trace
    work/                /work index + /work/[slug] case study template
    teaching/            /teaching
    hackathons/          /hackathons
    publication/         /publication
    about/               /about
    contact/             /contact
    sitemap.ts           Dynamic sitemap.xml
    robots.ts            robots.txt
    layout.tsx           Root layout, fonts, theme, header/footer, JSON-LD
    globals.css          Design tokens + base styles
  components/
    sections/            Homepage section components
    ui/                  Small shared primitives (section heading, status badge)
    sections/hero.tsx, sections/ask-portfolio.tsx   Hero and chatbot
    live-pipeline.tsx    The stepping pipeline in the hero
    mode-switch.tsx      Engineer / Instructor toggle
    mode-ordered.tsx     Reorders homepage sections for the current mode
    header.tsx, footer.tsx, contact-form.tsx, architecture-flow.tsx, ...
  content/               Typed content — the single source of truth for copy
    site.ts               Site-wide config, nav, contact info
    experience.ts          Architecture/leadership roles
    skills.ts               Capabilities, architecture highlights, 6-step process
    projects.ts              All 7 case studies (typed Project[])
    teaching.ts               Teaching roles, curricula, philosophy
    hackathons.ts               Hackathon events
    publication.ts               The one verified publication
    pipeline.ts                  Hero pipeline stages for each mode
  lib/
    mode.tsx              Mode provider, useMode(), pre-paint script
    knowledge.ts          Chatbot passages and BM25 search (server only)
    utils.ts, metadata.ts, structured-data.ts, actions.ts (contact form server action)
public/
  Abdullah-Wagih-Technical-CV.pdf
  Abdullah-Wagih-Teaching-CV.pdf
```

---

## 5. Editing Content

**Almost everything visible on the site lives in `src/content/*.ts`.** Don't
hunt through components to change copy — edit the typed data files instead:

- **Add or edit a case study** → `src/content/projects.ts`. Each project is a
  typed object; add a new one and it automatically gets a route at
  `/work/<slug>`, a card on `/work`, and (if you add its slug to another
  project's `relatedProjects`) a related-work link.
- **Change experience/roles** → `src/content/experience.ts`
- **Change skills/capabilities** → `src/content/skills.ts`
- **Change teaching content** → `src/content/teaching.ts`
- **Change hackathons** → `src/content/hackathons.ts`
- **Change publication details** → `src/content/publication.ts` (title, DOI,
  volume, issue, link). The UI omits any field left `undefined`.
- **Change the hero pipeline** → `src/content/pipeline.ts`. Each stage lists
  the project slugs it links to.
- **Mode-specific content** → wrap it in an element with the class
  `only-engineer` or `only-instructor`. Section order per mode is set in
  `src/app/page.tsx`.
- **Site-wide config** (nav, contact info, both CV files, role line, learner
  count) → `src/content/site.ts`

### The `reviewNote` field

`src/content/projects.ts` has an optional `reviewNote` field on `Project`. It
is **never rendered** — it's a note-to-self for the content owner. Currently
`rashad` uses it (not in the Technical CV) and `umrany` uses it (confirm the
public wording with Syntech before the PR goes live).

---

## 6. Design System Notes

- **Palette:** ink navy canvas in dark mode (`#0D1729`, the default) and a cool
  off-white in light mode (`#F5F7FB`), navy ink (`#1B2A4A`), steel-blue lines.
  The primary accent is a CSS-variable scale that changes with the mode:
  jade green taken from the CV (`#1F7A5C`) for Engineer, chalk amber for
  Instructor. Tailwind's `primary-*` classes read those variables, so every
  component follows the mode without extra code.
- **Type:** IBM Plex Sans for everything, IBM Plex Mono only for real data
  (dates, metrics, the chatbot trace). Labels are sentence case; there are no
  all-caps eyebrows.
- **Signature element:** the live pipeline in the hero. It is the one moving
  thing on first load; everything else stays quiet. The "Under the hood"
  panel reuses the same pipeline language vertically.
- **Motion:** the pipeline steps every 3.4 s only while it is on screen, and
  stops when a visitor picks a stage. Reduced motion turns off the moving
  packets and auto-advance. The tech marquee is a single slow row that pauses
  on hover and focus.

---

## 7. Accessibility Notes

- Skip-to-content link (visible on keyboard focus)
- Semantic heading hierarchy on every page
- Visible focus rings (`:focus-visible`) site-wide
- `prefers-reduced-motion` respected globally (see `globals.css` and
  `useReducedMotion()` in animated components)
- Accessible mobile menu (`aria-expanded`, `aria-controls`, focus returns on close)
- Form fields have associated `<label>` elements; error/success states use `role="status"`
- Color contrast checked against the design tokens for both light and dark mode
- Mode switch is a labelled group of `aria-pressed` buttons; switching modes
  keeps DOM order and focus order matching the visual section order
- The hero pipeline is a tablist (arrow keys, Home, End) with a live detail panel
- Chat answers are announced through a polite live region

---

## 8. Performance Notes

- No client-side database; content is static, typed TypeScript data compiled
  at build time
- Project case studies are statically generated (`generateStaticParams`)
- Minimal client components — most of the site is server-rendered; only
  interactive pieces (header menu, theme toggle, contact form, animated
  reveals) opt into `"use client"`
- No heavy background video, canvas, or WebGL
- `next/image` ready for use if/when real photography is added (none is used
  currently — all visuals are CSS/SVG-based by design, per the brief)

---

## 9. Final Validation Report

Run locally against this build:

| Check                                   | Result |
| ----------------------------------------- | ------ |
| `npm install`                             | ✅ Pass |
| `npm run lint`                            | ✅ Pass — no warnings or errors |
| `npm run typecheck` (`tsc --noEmit`)      | ✅ Pass |
| `npm run build`                           | ✅ Pass — 20 routes (incl. dynamic `/api/ask`) |
| All routes return HTTP 200                | ✅ Verified (`/`, `/work`, all 7 case studies, `/teaching`, `/hackathons`, `/publication`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt`) |
| Unknown route returns 404                 | ✅ Verified |
| Both CV downloads serve correct MIME type | ✅ Verified |
| Placeholder scan (`[X]`, `[N]`, `[XX]`, lorem ipsum, TODO) | ✅ None found in rendered content |
| `reviewNote` field never rendered in UI   | ✅ Verified |
| JSON-LD present on homepage & publication page | ✅ Verified |
| Reduced-motion support                    | ✅ Implemented globally |
| Dark mode                                 | ✅ Implemented (class-based toggle) |
| Scroll-triggered reveals fire correctly on real scroll (verified via headless-browser scroll simulation) | ✅ Verified — live pipeline, `ProcessFlow` connecting lines, `ArchitectureFlow` staggered nodes, and `TechMarquee` all confirmed visually |
| Marquee pauses on hover/focus and is disabled under reduced motion | ✅ Verified in code (`group-hover:[animation-play-state:paused]`, `motion-safe:` variant, global reduced-motion override) |

v3 was also checked with headless Chrome screenshots: home in both modes and
both themes at 1440, 1024, and 390 px, the chatbot answering, a case study,
and the publication page.

**Not verified in this environment:** Lighthouse scores and a screen-reader
walkthrough. The design was built against the
breakpoints and accessibility requirements in the brief, but running
Lighthouse and a manual screen-reader pass after deployment is recommended
before calling this fully production-verified.

---

## 10. Information Still Requiring Confirmation

These were deliberately left out of the visible UI rather than guessed:

1. **UMRANY wording** — confirm with Syntech that the public description of
   the engagement is approved (see `reviewNote` in `projects.ts`).
2. **Rashad project** — not one of the Technical CV's six Selected Client
   Projects. Retained as an additional, non-featured project by decision on
   2026-10-21 (see `reviewNote` in `projects.ts`).
3. **Learner count** — the site says 1000+ learners, matching the updated
   Teaching CV.
4. **Portfolio URL** — the site's own canonical URL is read from
   `NEXT_PUBLIC_SITE_URL` and must be set in Vercel once a domain is chosen.
5. **English language proficiency** — intentionally not displayed anywhere on
   the site, since it wasn't relevant to any section and its exact wording
   has been inconsistent across CV drafts.
