# Notionize Consulting — Visual Overhaul Design

Date: 2026-12-08 · Status: draft for approval

## 1. Intent

Bring the marketing site up to a 2026 small-startup aesthetic. It should be exciting and visually arresting, and still professional enough for a consultancy that sells to businesses. The brand stays: the name, the navy `#0a2540`, the blue-600 → indigo-600 gradient, and one accent colour per service line (Templates = blue, Audits = purple, Automation = green). What changes is how all of that is presented.

The owner asked for:
- page transitions
- a more visually arresting hero
- a rotating carousel that shows the templates sold on Notion and/or the services offered
- the latest front-end trends, with a professional touch
- dark mode preferred, with a light/dark toggle

## 2. Goals, non-goals, anti-goals

**Goals**
- A shared design system (tokens, primitives, motion presets) that every page uses, so the site reads as one product.
- Dark-first theme with a persisted light/dark toggle and no flash of the wrong theme on load.
- New hero: a navy aurora background with a "live Notion window" carousel.
- Page transitions on every client-side navigation.
- Restyle every existing page: Home, About, FAQ, Contact, Blog index, Blog post, and the three Solutions pages.
- A new site footer.

**Non-goals**
- Copy rewrites. Keep the existing text unless a layout change forces trimming. The duplicated home-page sections are merged (§6.3), which is a structural change, not new copy.
- No new pages and no changes to routes, the Notion blog data layer, or the contact API, except the escaping fix in §9a.
- No CMS or e-commerce changes. Template "buy" links still point to notion.com/@nconsulting and Gumroad.

**Anti-goals (a failure even if it technically works)**
- Gimmicky motion that slows reading or delays the first meaningful paint. The hero headline and CTA must be visible without waiting on animation (LCP).
- Anything unreadable: body-text contrast below WCAG AA in either theme.
- Motion that ignores `prefers-reduced-motion`.
- Hydration mismatches from theme or motion code (see the known pitfall in §9).
- A different-looking site per page because parallel builders invented their own cards and buttons.

## 3. Constraints

- Stack: Next.js 16.0.10 (App Router), React 19.2, Tailwind CSS v4 (`@import "tailwindcss"`, CSS-first config, no `tailwind.config`), TypeScript, lucide-react, and framer-motion 12, which is installed but not yet used.
- `@radix-ui/themes` and `radix-ui` are installed but unused. Builders may use `radix-ui` primitives for accessibility (Accordion for FAQ, Tabs, DropdownMenu for the Solutions nav). Do not use Radix Themes styling.
- Deployed on Vercel. Keep `@vercel/analytics`.
- The `dark:` variant is already defined as `@custom-variant dark (&:where(.dark, .dark *));`. Keep it class-based.
- Lint must pass (`npm run lint`), and so must `npm run build`.

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| A | Navy aurora hero + 3D tilted card carousel of services; bento grids below | Most striking; shows what we *do* rather than what clients *get* |
| B | Hero centred on a mock Notion browser window whose content cycles through templates/services | Most persuasive (shows product); calmer |
| C | Fully dark "premium" site with cursor spotlights and glow borders | Very current; risked leaving the brand behind on long pages |

**Chosen: an A + B hybrid, dark-first, borrowing C's spotlight details.** This was Claude's call, delegated by the owner. The owner then asked for dark-first with a toggle, which removes C's main drawback. Rationale: A's motion and colour create the "arresting" first impression; B's window carousel provides proof of the product. Templates and services are both slides, so neither has to be dropped.

## 5. Design system (Wave 0: everything else depends on it)

### 5.1 Theme and tokens (`app/globals.css`)
- Define semantic CSS variables for both themes and expose them through Tailwind v4 `@theme inline` so pages use classes like `bg-surface`, `text-muted`, `border-subtle`, `bg-brand-gradient`.
- Required tokens (names are a builder's call, but must cover):
  - background (page)
  - surface (cards)
  - surface-raised
  - border-subtle
  - foreground
  - muted foreground
  - brand (blue)
  - brand-2 (indigo)
  - accent-templates (blue)
  - accent-audits (purple)
  - accent-automation (green)
  - focus ring
- Dark theme: based on the brand navy. Page background is a deep navy (around `#06182b`, darker than `#0a2540`); surfaces step lighter toward `#0a2540` and beyond.
- Light theme: off-white base, with navy `#0a2540` as the foreground (as today).
- Every page must use tokens. After the overhaul, no page file should contain raw `gray-*`, `bg-white` or `dark:` palette classes. Primitives may use `dark:` where tokens can't express something.

### 5.2 Theme switching
- Use `next-themes`, a new dependency (Claude's call; mature, and solves the flash-of-wrong-theme problem): `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`, and add `suppressHydrationWarning` on `<html>`.
- `ThemeToggle` component (sun/moon, animated icon swap) lives in the header, desktop and mobile. It must render a stable placeholder until mounted to avoid a hydration mismatch.

### 5.3 Typography
- Keep Geist Sans for UI/body and Geist Mono for small labels/eyebrows.
- Add **Instrument Serif (italic)** via `next/font/google` as an accent display face. Use it only for one or two highlighted words per headline (e.g. "Supercharge your *productivity stack*"). Claude's call: this editorial-serif-accent pairing is the current startup trend and adds a premium feel. The builder may drop it if it fights the brand, but must then note that in its report.
- Fluid headline sizes with `clamp()`; tight tracking on display sizes.

### 5.4 Primitives (`components/ui/`)
Every page builds from these:
- `Button`: variants `primary` (brand gradient, subtle inner highlight), `secondary` (glass/outline), `ghost`; sizes `sm`/`md`/`lg`. Renders as `Link` when given `href`.
- `Section`: consistent vertical rhythm and max width, plus optional `eyebrow` / `title` / `subtitle` header.
- `Card`: token surface, 1px subtle border, large radius. Optional `spotlight` prop: a radial highlight that follows the cursor via CSS variables set on pointermove, so hovering doesn't trigger React re-renders. Optional `accent` prop: `templates | audits | automation`.
- `Badge`/`Eyebrow`: pill label.
- `BentoGrid` + `BentoItem`: an asymmetric responsive grid; items span 1–2 columns or rows.
- `Reveal`: a scroll-into-view fade/rise wrapper built on framer-motion `whileInView`, once only.
- `Marquee`: an infinite horizontal scroll using a CSS animation, pausing on hover. Used for the integration logos and the tools row.
- `GradientText`: the brand gradient applied to text.
- Background effects: `Aurora` (animated blurred blobs in brand blue, indigo and a touch of purple; CSS keyframes only) and `Grain` (an SVG noise overlay at low opacity). `GridPattern` replaces the dead `bg-grid-slate-*` / `/grid.svg` references.

### 5.5 Motion rules (`lib/motion.ts`)
- Shared easing and duration presets (e.g. a fast ease-out for UI and a softer spring for the carousel). Durations are 150–600 ms; nothing loops faster than 6 s except the carousel timer.
- Reduced motion: CSS animations sit inside `@media (prefers-reduced-motion: no-preference)`. framer-motion uses `MotionConfig reducedMotion="user"` at the root. The carousel must not auto-advance when reduced motion is requested.

## 6. Components and pages

### 6.1 Header
- Floating, rounded "pill" nav: inset from the edges, glass background (`backdrop-blur`, translucent surface, subtle border), sticky. On scroll past about 20 px it shrinks slightly and the border strengthens.
- Wordmark: "Notionize" in gradient text plus "Consulting". There is no logo asset; a simple monogram mark (an "N" in a gradient rounded square, built in SVG/CSS) is the builder's call.
- The Solutions dropdown becomes a small mega-menu: three items, each with its accent icon and a one-line description. Make it keyboard accessible (Radix DropdownMenu or NavigationMenu is acceptable).
- Right side: ThemeToggle, then a "Get Started" primary button.
- Mobile: a full-height sheet menu with staggered link reveal.
- Fix: the current dropdown has no keyboard or Escape handling.

### 6.2 Footer (new: `components/Footer.tsx`, added to `app/layout.tsx`)
- Large closing CTA band ("Ready to build a smarter workspace?" plus button) over an aurora background, then link columns: Solutions, Company (About, Blog, FAQ), Contact, and an external "Notion Marketplace" link. © line.

### 6.3 Home (`app/page.tsx`)
The current home repeats the three services three times (hero cards, ServicesList, Features). New order:
1. **Hero** (6.4)
2. **Tools marquee**: "Works with Notion, Zapier, Make, Slack, Google Workspace, Jira, ClickUp, Atlassian…" as text/lucide chips. No third-party logo files.
3. **Solutions bento**: replaces both `ServicesList` and `Features`. One large tile per service line (Templates "Most popular", Audits, Automation) with accent colour, spotlight hover, the existing bullet content, and a CTA to its Solutions page. Two small tiles carry the "All Things Notion / training" and "Beyond Notion: ClickUp, Atlassian" content from `ServicesList`.
4. **How it works**: the 4-step process (Discovery, Workshop, Quick wins, Deliverables, reused from the Audits page data) as a horizontal connected timeline whose line draws on scroll.
5. **Closing CTA**: provided by the footer band.

`ServicesList.tsx` and `Features.tsx` are deleted once unused, as are the empty stubs `BlogList.tsx` and `ContactForm.tsx`.

### 6.4 Hero (`components/Hero.tsx` plus `components/hero/*`)
- Full-viewport-height section (min about 90svh). It is always navy in both themes, because it is the brand moment; in light mode the rest of the page transitions to light below it.
- Background: Aurora + GridPattern (masked radial fade) + Grain.
- Layout: two columns on large screens (copy left, carousel right), stacked on mobile with the copy first.
- Copy: an eyebrow badge ("Notion & AI automation consultancy"), then the headline with a serif-italic gradient accent, the existing sub-copy, two CTAs (primary "Explore solutions" → `#solutions`; secondary "Browse templates" → the notion.com profile), and a small trust row (e.g. "Certified-level Notion expertise · Templates from $19 · Audits from $75", built from existing prices).
- Headline animates in word by word. It must be server-rendered and visible with JS disabled: animate opacity/transform from an already-painted state, never from `display:none`.
- **Showcase carousel** (`components/hero/ShowcaseCarousel.tsx`, client):
  - A mock browser/Notion window: traffic-light dots, a URL bar reading `notion.so/…`, a faux sidebar, and a page body.
  - Slides are data-driven from `lib/showcase.ts`. Five slides:
    1. Startup Operations Hub (template, $29)
    2. Content Creator Suite (template, $24)
    3. Freelance Business OS (template, $19)
    4. Workspace Audit (service; shows a mini "audit report" with scores)
    5. AI Automation (service; shows a mini flow: trigger → AI → Notion)
  - Each slide's body is a stylised HTML/CSS mock (fake database rows, kanban columns, progress bars, tags in the accent colour), not screenshots. The data shape allows an optional `image` per slide, so real screenshots can be added later.
  - Auto-advance every 5 s with a progress bar on the active tab. It pauses on hover/focus and when the tab is hidden. Tabs below the window are clickable. Swipe works on touch, and left/right arrow keys work when focused. Transitions are a crossfade with a slight scale/blur, using framer-motion `AnimatePresence`.
  - Each slide has a CTA chip ("Get template →" external, or "Book an audit →" internal).
  - Light 3D: the window has a subtle perspective tilt that eases toward the cursor on desktop (disabled with reduced motion or touch).
  - Accessibility: `role="region"`, `aria-roledescription="carousel"`, labelled slides, a pause button, and live-region politeness off while auto-rotating.

### 6.5 Page transitions
- **Primary:** React's View Transitions via Next 16's `experimental.viewTransition: true` in `next.config.ts`, wrapping page content in `<ViewTransition>` (import as Next 16 documents it: `unstable_ViewTransition` from `react`). The default is a crossfade plus an 8–12 px upward slide of the main content, while the header and footer stay put. Optional shared-element morph: the home Solutions bento tile → the matching Solutions page hero, via a matching `name`.
- **Fallback, if the experimental API fails the build or misbehaves:** a framer-motion enter animation in `app/template.tsx` (fade/rise on each navigation). The builder must try the primary first and report which one shipped.
- The FOUC and theme toggle must not trigger a page transition.
- Reduced motion: transitions are instant.

### 6.6 Solutions pages (`app/solutions/{templates,audits,automation}`)
- Shared `SolutionHero`: a navy band with aurora tinted toward the page's accent colour, plus eyebrow, title, sub-copy and CTA.
- Pricing/package cards use `Card` with `accent` and `spotlight`. The "popular" card gets an animated gradient border.
- Process steps use the same timeline component as the home page.
- The integrations list (automation page) becomes a `Marquee` or bento of chips.
- Keep all existing prices, features, CTAs and links.

### 6.7 About and FAQ
- About: an editorial hero. The Mission/Vision/Approach tabs become an animated segmented control (shared-layout highlight pill). Features and values go in a bento grid; replace the emoji with lucide icons in accent tiles. The founder card gets a gradient ring around the "CJ" monogram.
- FAQ: an accessible accordion (Radix Accordion) with smooth height animation and a plus/minus icon morph. Add a "Still have questions?" card with CTA. Replace the `<a href="/contact">` with `Link`.

### 6.8 Contact
- Two columns: left, a pitch plus contact-method cards; right, the form in a glass card.
- Restyle the existing tabs as a segmented control. Inputs get floating labels, focus rings in the brand colour, and clear error/success states (animated).
- **Behaviour must not change:** the same fields, validation, `/api/contact` payload (including `contactType`) and status handling.

### 6.9 Blog
- Index: the newest post is a large featured card, the rest a grid. Cards have an image zoom on hover, tag pills, and the date in mono. Remove the `console.log(posts)`.
- Post page: a reading layout with max width about 68ch, a cover image hero, meta row, and tag pills. Add `@tailwindcss/typography` (new dev dependency; `@plugin "@tailwindcss/typography";` in globals.css) so the existing `prose` classes work, themed with tokens. A thin reading-progress bar at the top is the builder's call.
- **Bug fix:** `components/renderNotionBlocks.tsx` renders `next/image` without `width`/`height`/`fill`, which throws at runtime. Use a wrapped `fill` with an aspect container, or explicit dimensions. Consecutive list items should be wrapped in `ul`/`ol` (currently orphan `<li>`s).
- Leave `lib/notion.ts` alone except to remove its `console.log`.

## 7. Delivery plan (coordinator plus subagents)

Claude coordinates; subagents implement. File ownership is disjoint within each wave.

| Wave | Agent | Owns |
|---|---|---|
| 0 | foundation | `app/globals.css`, `app/layout.tsx`, `next.config.ts`, `package.json`, `lib/motion.ts`, `components/ui/**`, `components/ThemeToggle.tsx`, `components/providers.tsx`, view-transition wrapper or `app/template.tsx` |
| 1 | shell | `components/Header.tsx`, `components/Footer.tsx` |
| 1 | home | `app/page.tsx`, `components/Hero.tsx`, `components/hero/**`, `components/home/**`, `lib/showcase.ts`, deletes `ServicesList.tsx` and `Features.tsx` |
| 1 | about-faq | `app/about/page.tsx`, `components/AboutNotionize.tsx`, `app/faq/page.tsx` |
| 2 | solutions | `app/solutions/**`, `components/solutions/**` (may import home's timeline) |
| 2 | blog-contact | `app/blog/**`, `components/renderNotionBlocks.tsx`, `lib/notion.ts` (log removal only), `app/contact/page.tsx`, deletes `BlogList.tsx` and `ContactForm.tsx` |
| 3 | coordinator | integration, `npm run lint`, `npm run build`, screenshots at 375/768/1440 in both themes, contrast and reduced-motion checks, fixes |

Rules for parallel waves (from prior lessons):
- Only the coordinator runs `npm run build`, `next dev`, or installs packages; all of that happens in wave 0 or 3.
- Agents verify with `npx eslint <their files>` and `npx tsc --noEmit --incremental false`. A type error naming a symbol that clearly exists is cross-talk from a sibling agent: re-run before "fixing" it.
- No `git stash`, `checkout`, `reset` or `clean` while agents are running.
- If an agent needs a missing primitive, it reports that rather than editing `components/ui/**`. The coordinator adds it.

## 8. Left to the builder
Exact token values (within the stated direction and AA contrast), aurora colours and timing, the monogram design, spacing scale, bento column spans, the reading-progress bar, which Radix primitives to use, and per-slide mock layouts.

## 9. Known pitfalls
- framer-motion's `useReducedMotion` reads `matchMedia` during the client's first render, so branching markup on it causes a hydration mismatch. Prefer `MotionConfig reducedMotion="user"` and CSS media queries. If markup must differ, gate on a mounted flag (`useSyncExternalStore`).
- Theme toggle icons must not render theme-dependent markup before mount.
- Tailwind v4: plugins use `@plugin` in CSS; there is no `tailwind.config.js`.

## 9a. Decisions from builder review
- **Contact details (owner decision):** `notionizeconsulting@gmail.com` is the only live contact. Replace `contact@notionize.consulting` on the Templates page with it, and remove the Calendly link: "Book a call" CTAs go to `/contact` with the matching `?type=`. There is no booking link anywhere on the site.
- **"Most popular" on Templates:** already on the Template Pack card in the current `Features.tsx`, so it stays.
- **Hero trust row (Claude's call):** use only facts from existing content, e.g. "Templates from $19 · Audits from $75 · AI automation pilots". Drop "Certified-level"; About's existing "certified" wording is untouched. Other new microcopy (eyebrows, mega-menu one-liners, footer CTA) is allowed if it makes no factual claims.
- **CTAs preselect the contact tab (Claude's call):** the Contact page reads `?type=general|audit|template` (its existing tab keys; automation CTAs use `general`) to set the initial tab. This is purely additive; fields, validation and payload stay the same.
- **Showcase mock data (Claude's call):** obviously illustrative. Each slide carries a small "Sample" label; template slides use generic rows; the audit slide shows category labels with bars, not numeric scores.
- **Contact API (security fix, per the owner's standing rule to fix OWASP issues):** HTML-escape `name`, `email`, `message`, `contactType` and the extra fields before interpolating them into the email HTML in `app/api/contact/route.ts`. This is the only API change; it goes to the blog-contact agent.
- **Verification (Claude's call):** wave 3 uses the real Notion keys read-only to render the blog. The owner allows one live test email through the contact form.

Status: approved by owner 2026-12-08.

## 10. Acceptance
- Lint and build pass.
- Every page renders correctly in dark and light at 375, 768 and 1440 px.
- No hydration warnings in the console.
- The theme persists across reloads without a flash.
- Page transitions work in Chrome and degrade cleanly elsewhere.
- The carousel auto-plays, pauses on hover and focus, and responds to keyboard and swipe.
- Reduced motion stops all non-essential animation.
- The contact form still submits successfully.
- Body text meets WCAG AA in both themes.
