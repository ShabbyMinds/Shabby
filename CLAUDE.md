# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website for ShabbyMinds (AI & web solutions agency). Next.js 14 App Router, React 18, TypeScript, Tailwind CSS 3, shadcn/ui (Radix), framer-motion, GSAP + ScrollTrigger, Lenis. Originally generated with v0 (package name `my-v0-project`). There is no backend, database, or test suite.

## Commands

```bash
npm install      # package-lock.json is the real lockfile (pnpm-lock.yaml is an empty stub)
npm run dev      # dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # next lint (no ESLint config is committed; first run will prompt to create one)
npx tsc --noEmit # type-check
```

`next.config.mjs` sets `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors`, so **`npm run build` succeeds even with type errors**. Run `npx tsc --noEmit` to actually catch them. Images are `unoptimized`.

## Architecture

- **Routes are thin wrappers.** Each `app/<route>/page.tsx` usually just renders `<Navbar />`, one page-level component from `components/` (e.g. `components/contact-page.tsx`, `components/pricing-page.tsx`), and `<Footer />`. The page content and logic live in `components/*.tsx`. Some pages (e.g. `app/become-partner/page.tsx`) are self-contained client components instead.
- **Service pages are data-driven.** Each `app/services/<slug>/page.tsx` defines a `service` object (title, icon, description, features, benefits, process, deliveryTime, …) and passes it to the shared `components/service-detail-page.tsx`. To add a service, copy an existing one, then add it to the services dropdown list in `components/navbar.tsx` (and the services overview in `components/services-page.tsx` if applicable).
- **Navigation** is hard-coded in `components/navbar.tsx` (main nav items + services dropdown); footer links in `components/footer.tsx`.
- **Forms** submit through Formspree (`@formspree/react` `useForm` with form IDs hard-coded in `components/contact-page.tsx` and `app/become-partner/page.tsx`).
- **Careers** (`/careers`): roles live in `lib/careers.ts` (the API accepts only slugs listed there). The form posts to the only API route, `app/api/careers/route.ts` (zod validation, hidden `company_website` honeypot), which saves to MongoDB collection `career_applications` via `lib/mongodb.ts`. Uploaded resumes (PDF/DOC/DOCX, checked by file signature, max 2 MB to stay under Vercel's 4.5 MB body limit) go in `career_resumes` as BSON Binary; application references (`SM-<n>`) come from an atomic `$inc` on `counters._id = "career_ref"`, which the first application creates at a random 6-digit number; `/api/careers/resume/<id>` downloads one behind HTTP Basic auth with `CAREERS_ADMIN_PASSWORD` (closed if unset). Needs `MONGODB_URI` (and optionally `MONGODB_DB`, default `shabbyminds`) in the environment (Vercel); never put the URI in code. After saving, the route emails the applicant a confirmation (`lib/career-email.ts`) through the Hostinger Mail REST API (`lib/mail.ts`, plain `fetch`, no SDK) from `career@shabbyminds.com`; it needs `HOSTINGER_MAIL_API_TOKEN` (optional `HOSTINGER_MAIL_MAILBOX_ID`, else looked up via `/api/v1/me`; `CAREERS_MAIL_FROM`). Without the token no email is sent; a mail failure never fails the application. Job descriptions (`about`, `youWill`, `lookingFor`, `niceToHave`) and per-type `perks` also live in `lib/careers.ts`.
- **Design system (editorial, light with dark sections):** cream background (`bg-cream`), ink text (`text-ink`), pastel accents (`blush`, `sky`, `sage`, `mist`) and brand red (`brand`), all defined in `tailwind.config.js`. Fonts come from `app/layout.tsx`: Instrument Serif (`font-serif`, headings), Inter Tight (`font-sans`, body), DotGothic16 (`font-dot`, clocks). Type and layout classes live in `app/globals.css`: `t-display`, `t-h1`–`t-h4`, `t-large`, `t-eyebrow`, `u-container`, `u-section`, `field` / `field-label` for form inputs. Headings use the pattern `Plain words <em className="italic">emphasis.</em>`. Use `cn()` from `lib/utils.ts` for class merging.
- **Dark sections must set `data-nav="dark"`.** The navbar checks which section is under it and switches to light text / light logo when that section has the attribute. It also hides on scroll down and reappears on scroll up.
- **Motion primitives** (`components/motion/`, all client components):
  - `smooth-scroll.tsx` wraps the app in `layout.tsx` and runs Lenis on GSAP's ticker, resetting scroll on route change.
  - `split-text.tsx` does the word-by-word blur-up headline reveal (`trigger="load"` for heroes, `"scroll"` by default). It splits nested elements one level deep.
  - `reveal.tsx` does block blur-up reveals; with `stagger` it animates direct children in turn.
  - `parallax.tsx` (scrubbed drift), `floating.tsx` (depth-of-field hero cards: wrap each in `<FloatItem depth={0..1}>`; low depth = blurred/small/far and drifts off-screen with a blur-out/blur-in loop, depth ≥ 0.5 bobs in place and periodically "breathes" out/in; also scroll + pointer parallax scaled by depth. The hero's cards live in `components/hero-floats.tsx` and use no Lucide icons), `draw-line.tsx` (SVG stroke drawn on scroll), `scroll-words.tsx` (scrubbed word lighting), `drawer.tsx` (one-open-at-a-time accordion).
  - `gsap.ts` registers ScrollTrigger and exports the shared easing/blur presets.
  - `app/template.tsx` adds a fade-in page transition.
  - All of these skip animation under `prefers-reduced-motion`.
- **Buttons:** `AnimatedButton` is a pill whose label rolls up on hover. Variants: `default` (ink), `outline`, `light` (for dark sections), `brand`, `ghost`. On dark sections, use `variant="light"`, or use `outline` with `className="text-cream ring-white/25 hover:ring-white/70"`.
- **Logos:** `public/shabbyminds-logo-dark.png` (for light backgrounds), `shabbyminds-logo-light.png` (for dark), `shabbyminds-mark.png` (icon only, transparent). The original `shabbyminds-short-logo.png` has an opaque black background.
- **Path alias:** `@/*` maps to the repo root (e.g. `@/components/ui/button`).

## Gotchas / dead code

- `components/ui/` is shadcn-generated; add new primitives via `npx shadcn@latest add <name>` rather than hand-writing. Note `components.json` references `tailwind.config.ts`, but the actual file is `tailwind.config.js`.
- `app/components/` (Header, Hero, Pricing, etc.) is **not imported anywhere** — the live components are in `components/`. Similarly `styles/globals.css` is unused (only `app/globals.css` is imported).
- Unused files in `components/` (nothing imports them): `brand-strategy`, `business-selector`, `cta`, `cursor-effect`, `features`, `how-we-work`, `interactive-cta`, `mouse-move-effect`, `services`, `services-overview`, `success-stories`, `success-stories-redesign`, `testimonials`, `theme-provider` (plus `glossy-icon`, used only by unused files).
- Only the Formspree forms actually send data. The `/inquiry` form (`customer-inquiry.tsx`) fakes submission with `setTimeout`, `/get-started` (`get-started-flow.tsx`) is a multi-step wizard that never sends anything, and the newsletter inputs in `footer.tsx`/`animated-footer.tsx` only toggle local state.
- `AnimatedButton` (`components/animated-button.tsx`) is the button used site-wide. Its click handler overrides `onClick` and redirects to `/partner-landing-page` when the string children contain "request" or "lending".
- Service colours (`service.color`) are mapped to pastel classes through static lookup tables (`tints`) in `service-detail-page.tsx` and `services-page.tsx`. Don't build class names dynamically: Tailwind won't generate them.
- `/services/ai-automation` is an orphan route (not linked anywhere). It passes a different `service` shape (icon as a string, extra `useCases`/`technologies`); `ServiceDetailPage` handles both shapes.
- `/artists`, `/get-started`, `/inquiry` are not linked from the navbar. Their components (`artists-page`, `get-started-flow`, `customer-inquiry`) still use the old dark styling, so their route files wrap them in a `bg-ink` `data-nav="dark"` container. `animated-footer.tsx` is now unused.
- Duplicate hooks exist in both `hooks/` and `components/ui/` (`use-mobile`, `use-toast`).
- Several dependencies (`framer-motion`, `@formspree/react`, `@emotion/is-prop-valid`) are pinned to `latest` in `package.json`.
