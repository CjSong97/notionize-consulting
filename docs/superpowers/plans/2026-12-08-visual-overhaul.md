# Visual Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the Notionize Consulting site into a dark-first, motion-rich 2026 startup aesthetic. Brand colours are unchanged.

**Architecture:** One design-system layer comes first: tokens in `globals.css`, primitives in `components/ui`, motion presets and providers. Every page is then rebuilt from those pieces, by parallel agents with disjoint file ownership. Page transitions use React `<ViewTransition>` behind Next 16's `experimental.viewTransition`.

**Tech Stack:** Next.js 16.0.10 App Router, React 19.2, Tailwind v4 (CSS-first), framer-motion 12, next-themes, radix-ui, lucide-react, @tailwindcss/typography, and vitest (pure-logic tests only).

**Spec:** `docs/superpowers/specs/2026-12-08-visual-overhaul-design.md` (read it; §9a holds the owner decisions)

## Global Constraints

- Brand colours: navy `#0a2540`; deep navy base `#06182b`; gradient blue-600 `#2563eb` → indigo-600 `#4f46e5`; accents templates = blue `#3b82f6`, audits = purple `#a855f7`, automation = green `#22c55e`. Light-theme shades may be darker for AA contrast.
- Dark is the default theme (`defaultTheme="dark"`, `enableSystem={false}`), with a toggle persisted by next-themes.
- The only contact email is `notionizeconsulting@gmail.com`, exported as `CONTACT_EMAIL` from `lib/contact.ts`. No Calendly or other booking links.
- Keep existing copy, prices, features and external links (`https://www.notion.com/@nconsulting`, `https://notionize0.gumroad.com/`). No "certified" claims in new copy.
- Page files use token classes. No raw `gray-*`, `bg-white`, `slate-*` or `dark:` palette classes outside `components/ui/**`.
- Every animation respects `prefers-reduced-motion`: CSS goes inside `@media (prefers-reduced-motion: no-preference)`, and framer-motion uses root `MotionConfig reducedMotion="user"`. Never branch markup on `useReducedMotion()` without a mounted gate.
- Parallel agents never run `npm run build`, `next dev` or `npm install`. They verify with `npx eslint <files>` and `npx tsc --noEmit --incremental false`. An error naming a symbol that clearly exists is cross-talk: re-run before fixing. Never `git stash`, `checkout`, `reset` or `clean`.
- Agents do not edit files they don't own. A missing primitive is reported to the coordinator.

## Review Focus

1. **Theme on first load with no stored preference:** dark renders with no light flash and no hydration warning. Tested in Task 1 (layout has `suppressHydrationWarning`; provider config) and checked by eye in Task 11.
2. **The carousel when the tab is hidden, on hover or focus, or with reduced motion:** it stops advancing. Tested in Task 5 (`carouselReducer` pause reasons).
3. **Contact form input containing `<script>`, `&` or quotes:** the email HTML shows it escaped. Tested in Task 10 (`escapeHtml`).
4. **`/contact?type=` with a bogus or missing value:** falls back to the `general` tab. Tested in Task 10 (`parseContactType`).
5. **A Notion blog post with images and consecutive list items:** it renders without the next/image error, and lists are wrapped in `ul`/`ol`. Tested in Task 9 (`groupListItems`).

---

## File Map

| Path | Responsibility | Task |
|---|---|---|
| `app/globals.css` | tokens, theme vars, utilities, keyframes, typography plugin | 1 |
| `app/layout.tsx` | fonts, Providers, Header, PageTransition, Footer | 1 (Footer import added in 4) |
| `components/providers.tsx` | ThemeProvider + MotionConfig | 1 |
| `components/ThemeToggle.tsx` | sun/moon toggle | 1 |
| `lib/motion.ts`, `lib/accents.ts` | motion presets, accent class map | 1 |
| `vitest.config.ts` | test runner (node env, `@` alias) | 1 |
| `components/ui/*` | primitives | 2 |
| `components/PageTransition.tsx`, `next.config.ts` | page transitions | 3 |
| `components/Header.tsx`, `components/Footer.tsx` | site shell | 4 |
| `components/Hero.tsx`, `components/hero/*`, `lib/showcase.ts`, `lib/carousel.ts` | hero + carousel | 5 |
| `app/page.tsx`, `components/home/*` | home sections; delete `ServicesList.tsx`, `Features.tsx` | 6 |
| `app/about/page.tsx`, `components/AboutNotionize.tsx`, `app/faq/page.tsx` | about/faq | 7 |
| `app/solutions/**`, `components/solutions/*` | solutions | 8 |
| `app/blog/**`, `components/renderNotionBlocks.tsx`, `lib/notion.ts` | blog; delete `BlogList.tsx` | 9 |
| `app/contact/page.tsx`, `lib/contact.ts`, `lib/escapeHtml.ts`, `app/api/contact/route.ts` | contact; delete `ContactForm.tsx` | 10 |

Execution waves: **W0** Tasks 1→2→3 (one agent, sequential). **W1** Tasks 4, 5+6 (one agent), 7 in parallel. **W2** Tasks 8, 9, 10 in parallel. **W3** Task 11 (coordinator).

---

### Task 1: Theme foundation

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`, `package.json`
- Create: `components/providers.tsx`, `components/ThemeToggle.tsx`, `lib/motion.ts`, `lib/accents.ts`, `vitest.config.ts`, `lib/accents.test.ts`

**Interfaces — Produces:**
- Tailwind colour tokens (`--color-*` in `@theme inline`, mapped to CSS vars switched by `.dark`):
  - `canvas`: page background
  - `surface`, `surface-raised`
  - `line`: borders
  - `ink`, `ink-muted`
  - `brand`, `brand-2`
  - `templates`, `audits`, `automation`
  - `focus`
  - fixed (theme-independent): `navy` `#0a2540`, `navy-deep` `#06182b`
- Utilities (`@utility`): `bg-brand-gradient`, `text-brand-gradient`, `glass` (translucent surface + backdrop-blur + line border).
- Font vars: `--font-sans` (Geist), `--font-mono` (Geist Mono), `--font-serif` (Instrument Serif, italic 400) → classes `font-sans`, `font-mono`, `font-serif`.
- `Providers({ children }: { children: React.ReactNode })`
- `ThemeToggle()`: no props. It renders a fixed-size placeholder button until mounted.
- `lib/motion.ts`: `export const ease = { out: [0.16, 1, 0.3, 1] as const, inOut: [0.65, 0, 0.35, 1] as const }`, `export const duration = { fast: 0.15, base: 0.3, slow: 0.6 }`, `export const fadeUp: Variants`, `export const staggerContainer: (stagger?: number) => Variants`
- `lib/accents.ts`: `export type Accent = 'templates' | 'audits' | 'automation'`; `export const accentStyles: Record<Accent, { text: string; bg: string; softBg: string; border: string; glow: string }>`. The values are Tailwind class strings built from the tokens, e.g. `text: 'text-templates'`.

- [ ] **Step 1:** Install: `npm i next-themes` and `npm i -D @tailwindcss/typography vitest`. Add `"test": "vitest run"` to scripts.
- [ ] **Step 2:** Create `vitest.config.ts` (node environment, `@` → repo root alias). Write the failing test `lib/accents.test.ts`: for each of the three accents, every field of `accentStyles[a]` is a non-empty string, and `accentStyles.templates.text === 'text-templates'`.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL, because the module isn't found.
- [ ] **Step 4:** Implement `lib/accents.ts` and `lib/motion.ts`.
- [ ] **Step 5:** Run `npm test`. Expected: PASS.
- [ ] **Step 6:** Rewrite `app/globals.css`:
  - `@plugin "@tailwindcss/typography";`
  - keep the `dark` custom variant
  - `:root` (light) and `.dark` variable sets
  - `@theme inline` token mapping
  - utilities
  - keyframes `aurora-drift`, `marquee`, `grain-shift`, all used only inside `@media (prefers-reduced-motion: no-preference)`
  - `prose` themed via `--tw-prose-*` from tokens
  - `::selection` in brand
- [ ] **Step 7:** Update `app/layout.tsx`:
  - add Instrument Serif via `next/font/google` (`weight: '400', style: 'italic'`)
  - `<html lang="en" suppressHydrationWarning>`
  - body gets `bg-canvas text-ink font-sans antialiased`
  - wrap the tree in `<Providers>`
  - metadata title `"Notionize Consulting — Notion & AI Automation"`; keep the description
- [ ] **Step 8:** Implement `Providers`: `ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange` wrapping `MotionConfig reducedMotion="user"`. Implement `ThemeToggle`: `useTheme` + a `useSyncExternalStore` mounted gate; Sun/Moon from lucide with a rotate/scale swap; `aria-label="Toggle theme"`.
- [ ] **Step 9:** Run `npx eslint app components lib` and `npx tsc --noEmit --incremental false`, then `npm run build`. Expected: all pass. Old pages still compile (they use raw classes; that's fine until restyled).
- [ ] **Step 10:** Commit: `git add` the files above, then `git commit -m "feat(theme): add design tokens, dark-first theming and motion presets"`.

### Task 2: UI primitives

**Files:** Create `components/ui/{Button,Section,Card,Badge,Bento,Reveal,Marquee,GradientText,Aurora,Grain,GridPattern}.tsx` and `components/ui/index.ts` (barrel).

**Interfaces — Consumes:** Task 1 tokens, `Accent`/`accentStyles`, `lib/motion`. **Produces** (all accept `className?: string`; `children: React.ReactNode` where they wrap content):
- `Button({ variant?: 'primary'|'secondary'|'ghost' = 'primary', size?: 'sm'|'md'|'lg' = 'md', href?: string, external?: boolean, ...rest })`. It renders `next/link` when given `href`; `external` adds `target="_blank" rel="noopener noreferrer"`; otherwise it renders `<button>` with `ButtonHTMLAttributes`. `primary` uses `bg-brand-gradient` with an inner highlight and a hover lift. Every variant has a visible `focus-visible` ring in `focus`.
- `Section({ id?, eyebrow?: string, title?: React.ReactNode, subtitle?: React.ReactNode, align?: 'center'|'left' = 'center', children })`: vertical padding `py-24 md:py-32`, `max-w-7xl` container.
- `Card({ accent?: Accent, spotlight?: boolean, as?: 'div'|'article'|'li' = 'div', children })`. With `spotlight`, it is a client component: pointermove writes `--mx`/`--my` CSS vars via a ref (no state), and a radial-gradient overlay uses them.
- `Badge({ accent?: Accent, children })`: pill, mono uppercase, tracking-wide.
- `BentoGrid({ children })` and `BentoItem({ colSpan?: 1|2|3 = 1, rowSpan?: 1|2 = 1, children })`: a 1-column mobile → 3-column `lg` grid.
- `Reveal({ delay?: number = 0, as?: 'div'|'li'|'section' = 'div', children })`: client; framer `motion[as]` with `initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}` using `fadeUp`.
- `Marquee({ children, duration?: number = 40 })`: duplicates children for a seamless loop, pauses on hover, masks its edges. The second copy is `aria-hidden`.
- `GradientText({ serif?: boolean, children })`: `serif` adds `font-serif italic`.
- `Aurora({ tint?: Accent | 'brand' = 'brand' })`: absolutely positioned blurred blobs, `aria-hidden`.
- `Grain()` and `GridPattern()`: absolutely positioned, `aria-hidden`, `pointer-events-none`.

- [ ] **Step 1:** Implement all primitives and the barrel export.
- [ ] **Step 2:** Run `npx eslint components/ui` and `npx tsc --noEmit --incremental false`. Expected: clean.
- [ ] **Step 3:** Commit `feat(ui): add design-system primitives`.

### Task 3: Page transitions

**Files:** Modify `next.config.ts`, `app/layout.tsx`, `app/globals.css` (append only). Create `components/PageTransition.tsx`.

**Interfaces — Produces:**
- `PageTransition({ children })`, wrapping `{children}` in `layout.tsx` between Header and Footer.
- CSS: `::view-transition-old(page)` / `::view-transition-new(page)`, a crossfade with a 10 px rise over about 350 ms using `ease.out`. Under `prefers-reduced-motion: reduce` the duration is 0.
- Shared-element names for Task 6 and Task 8 to use: `solution-templates`, `solution-audits`, `solution-automation` (applied as `style={{ viewTransitionName }}`, or via `<ViewTransition name>`).

- [ ] **Step 1:** Add `experimental: { viewTransition: true }` to `next.config.ts`. Implement `PageTransition` with `import { unstable_ViewTransition as ViewTransition } from 'react'` and `<ViewTransition name="page">`.
- [ ] **Step 2:** Run `npm run build`. Expected: pass. **If the import or the build fails:** delete the `PageTransition` usage, remove the config flag, and create `app/template.tsx` (client) with a framer `motion.div` using `initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}`. Record which path shipped in the commit message.
- [ ] **Step 3:** Commit `feat(motion): add page transitions (view-transitions|template fallback)`.

### Task 4: Header and Footer

**Files:** Rewrite `components/Header.tsx`. Create `components/Footer.tsx`. Modify `app/layout.tsx` (add `<Footer />` after `PageTransition` only).

**Interfaces — Consumes:** `Button`, `GradientText`, `Aurora`, `Grain`, `ThemeToggle`, `accentStyles`, `CONTACT_EMAIL`. Import `CONTACT_EMAIL` from `lib/contact.ts`; if Task 10 hasn't created it yet, create `lib/contact.ts` with only `export const CONTACT_EMAIL = 'notionizeconsulting@gmail.com'`, which Task 10 then extends.

- [ ] **Step 1:** Header:
  - floating glass pill (`sticky top-3`, `mx-auto max-w-6xl`, `rounded-full`, `glass`)
  - shrinks after `scrollY > 20` (passive listener, class toggle)
  - monogram "N" in a `bg-brand-gradient` rounded square, plus the wordmark
  - Solutions mega-menu with Radix `DropdownMenu` from `radix-ui`. It has three items with accent icon tiles (CheckCircle templates, Search audits, Zap automation) and these one-liners:
    - Templates: "Premium templates + guided onboarding"
    - Audits: "Expert review of your workspace"
    - Automation: "AI workflows that run themselves"
  - links: Home, Solutions, About, Blog, FAQ; then ThemeToggle and a `Button size="sm" href="/contact"` reading "Get Started"
  - mobile: a full-screen sheet with staggered links, which closes on route change and on Escape
- [ ] **Step 2:** Footer: a CTA band (`bg-navy-deep` with Aurora + Grain; heading "Ready to build a smarter workspace?" with GradientText on "smarter workspace"; primary Button "Start a project" → `/contact`; secondary "Browse templates" → the notion.com URL, external). Then link columns:
  - Solutions: the 3 pages
  - Company: About, Blog, FAQ
  - Contact: `mailto:CONTACT_EMAIL` and Contact page
  - Elsewhere: Notion Marketplace and Gumroad

  Bottom row: `© {year} Notionize Consulting`.
- [ ] **Step 3:** Run eslint and tsc on the owned files. Commit `feat(shell): floating glass header with mega-menu and new footer`.

### Task 5: Hero and showcase carousel

**Files:** Create `lib/showcase.ts`, `lib/carousel.ts`, `lib/carousel.test.ts`, `components/hero/{ShowcaseCarousel,BrowserFrame,mocks}.tsx`. Rewrite `components/Hero.tsx` as a server component that renders the client carousel.

**Interfaces — Produces:**
- `type ShowcaseSlide = { id: string; kind: 'template' | 'service'; title: string; subtitle: string; accent: Accent; price?: string; mock: 'database' | 'kanban' | 'calendar' | 'audit' | 'flow'; cta: { label: string; href: string; external?: boolean }; image?: string }`
- `showcaseSlides: ShowcaseSlide[]`, in this order:
  1. `startup-ops` (template, $29, kanban, notion.com URL)
  2. `creator-suite` (template, $24, calendar)
  3. `freelance-os` (template, $19, database)
  4. `workspace-audit` (service, "From $75", audit, accent audits, CTA "Book an audit →" `/contact?type=audit`)
  5. `ai-automation` (service, "From $1,000", flow, accent automation, CTA "Start automating →" `/solutions/automation`)

  Template CTAs read "Get template →", external.
- `type CarouselState = { index: number; paused: { hover: boolean; focus: boolean; hidden: boolean; user: boolean; reducedMotion: boolean } }`
- `type CarouselAction = { type: 'next' } | { type: 'prev' } | { type: 'goto'; index: number } | { type: 'tick' } | { type: 'pause'; reason: keyof CarouselState['paused']; value: boolean }`
- `carouselReducer(state: CarouselState, action: CarouselAction, length: number): CarouselState`
- `isPaused(state: CarouselState): boolean`

- [ ] **Step 1:** Write failing tests in `lib/carousel.test.ts`:
  - `next` from the last index wraps to 0, and `prev` from 0 wraps to `length-1`
  - `goto` with an out-of-range index clamps into range
  - `tick` advances when not paused
  - `tick` does **not** advance when any one pause reason (`hover`, `focus`, `hidden`, `user`, `reducedMotion`) is true
  - `isPaused` is false only when every reason is false
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement `lib/carousel.ts` and `lib/showcase.ts`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Build the carousel:
  - `ShowcaseCarousel` (client) uses `useReducer` with the reducer.
  - A 5000 ms interval dispatches `tick`.
  - `visibilitychange` sets `hidden`; mouse enter/leave sets `hover`; focus within sets `focus`; the pause button toggles `user`; `matchMedia('(prefers-reduced-motion: reduce)')`, read in an effect, sets `reducedMotion`.
  - The progress bar on the active tab is a CSS animation keyed on the index, paused via `animation-play-state` when paused.
  - Swipe uses framer `drag="x"` with an offset threshold of 60 px; ArrowLeft/ArrowRight work when the region is focused.
  - `AnimatePresence mode="wait"` crossfades with `scale 0.98 → 1` and `blur 4px → 0`.
  - On a fine pointer without reduced motion, the frame tilt uses `useMotionValue` + `useSpring`, with rotateX/rotateY of at most 6°.
  - ARIA: `role="region" aria-roledescription="carousel" aria-label="Notionize showcase"`; each slide has `role="group" aria-roledescription="slide" aria-label="{n} of 5: {title}"`; tabs use `role="tablist"`.
- [ ] **Step 6:** `BrowserFrame({ url, children })` shows traffic-light dots, a URL bar (`notion.so/nconsulting/{id}`) and a faux sidebar. `mocks.tsx` exports `MockDatabase`, `MockKanban`, `MockCalendar`, `MockAudit` and `MockFlow`. Each takes `{ accent: Accent }` and is pure HTML/CSS with generic rows and a "Sample" badge corner label. The audit mock uses labelled bars with no numbers.
- [ ] **Step 7:** Build the Hero:
  - `section` with `min-h-[90svh]`, always `bg-navy-deep text-white` (independent of theme), plus Aurora, a radially masked GridPattern and Grain
  - two-column `lg` layout
  - Badge "Notion & AI automation consultancy"
  - h1 "Supercharge your" / GradientText serif "productivity stack"
  - the existing sub-copy
  - Buttons "Explore solutions" → `#solutions` and "Browse templates" → the notion.com URL (external, secondary)
  - trust row: "Templates from $19 · Audits from $75 · AI automation pilots"
  - the headline's word-by-word stagger starts from `opacity: 0.001`, not `display: none`, and the h1 text is in the server HTML
- [ ] **Step 8:** Run eslint and tsc. Commit `feat(home): navy aurora hero with showcase carousel`.

### Task 6: Home sections

**Files:** Rewrite `app/page.tsx`. Create `components/home/{ToolsMarquee,SolutionsBento,Timeline}.tsx`. Delete `components/ServicesList.tsx` and `components/Features.tsx`.

**Interfaces — Produces:** `type TimelineStep = { number: string; title: string; description: string; icon: LucideIcon }`; `Timeline({ steps }: { steps: TimelineStep[] })` (client); `processSteps: TimelineStep[]` exported from `components/home/Timeline.tsx`. The steps are the four from `app/solutions/audits/page.tsx`: Discovery Call, Workshop Session, Quick Wins, Deliverables.

- [ ] **Step 1:** `ToolsMarquee`: chips reading "Notion, Zapier, Make, Slack, Google Workspace, Gmail, Jira, ClickUp, Atlassian, Microsoft Teams".
- [ ] **Step 2:** `SolutionsBento` is a `Section` with `id="solutions"`, eyebrow "Solutions" and title "Streamlined solutions for your business".
  - Three large spotlight Cards carry the content of the three `Features.tsx` cards. Templates has a "Most popular" badge and `colSpan 2`. Each card links to `/solutions/{templates|audits|automation}` and has `viewTransitionName` `solution-{key}` on its icon tile.
  - Two small cards: "All Things Notion" and "Beyond Notion" (ClickUp, Atlassian), with copy from `ServicesList.tsx`.
- [ ] **Step 3:** `Timeline`: a horizontal 4-step line on `lg` that is vertical on mobile. The connector draws with framer `scaleX` driven by `whileInView`.
- [ ] **Step 4:** `app/page.tsx` renders `Hero`, `ToolsMarquee`, `SolutionsBento`, then `Section` "How it works" + `Timeline`. Delete the two old components. Run eslint and tsc. Commit `feat(home): bento solutions, tools marquee and process timeline`.

### Task 7: About and FAQ

**Files:** `app/about/page.tsx`, `components/AboutNotionize.tsx`, `app/faq/page.tsx`.

- [ ] **Step 1:** About:
  - editorial hero (`Section` + Aurora, title "Building smarter workspaces" with "smarter" as serif GradientText)
  - Mission/Vision/Approach as a segmented control: a framer `layoutId="about-tab"` highlight pill, and the content crossfades with `AnimatePresence`
  - features plus values in a `BentoGrid`
  - lucide icons replace the emoji: Rocket for Empowerment, Lightbulb for Innovation, Sparkles for Simplicity
  - founder card with a gradient ring around the "CJ" monogram
  - remove the dead `/grid.svg` reference
- [ ] **Step 2:** FAQ: Radix `Accordion` (`type="single" collapsible`). Content height animates via a CSS `grid-template-rows` transition or Radix's `--radix-accordion-content-height` keyframes. A Plus icon rotates 45° when open. Add a "Still have questions?" Card with `Button href="/contact"`.
- [ ] **Step 3:** Run eslint and tsc. Commit `feat(pages): restyle about and faq`.

### Task 8: Solutions pages

**Files:** `app/solutions/{templates,audits,automation}/page.tsx`. Create `components/solutions/{SolutionHero,PricingCard}.tsx`.

**Interfaces — Consumes:** `Timeline`/`TimelineStep` (Task 6), the view-transition names (Task 3), `CONTACT_EMAIL`. **Produces:**
- `SolutionHero({ accent: Accent; eyebrow: string; title: React.ReactNode; subtitle: string; cta?: { label: string; href: string } })`: always navy, with `Aurora tint={accent}` and an icon tile carrying `viewTransitionName` `solution-{accent}`.
- `PricingCard({ accent: Accent; icon: React.ReactNode; title: string; description: string; price: string; features: string[]; cta: { label: string; href: string; external?: boolean }; popular?: boolean })`. When `popular`, it gets an animated conic-gradient border (CSS `@property --angle`, rotating only when reduced motion is not requested).

- [ ] **Step 1:** Rebuild the three pages on these components. Keep every price, feature and link. Audits uses `Timeline` with its own steps. Automation integrations go in a `Marquee` of chips.
- [ ] **Step 2:** Contact links:
  - replace `contact@notionize.consulting` with `CONTACT_EMAIL`
  - remove the Calendly link: "Book a Call" → `/contact?type=template`
  - audit CTAs → `/contact?type=audit`
  - automation CTAs → `/contact?type=general`
  - "Contact Sales" stays `mailto:` `CONTACT_EMAIL`
- [ ] **Step 3:** Run eslint and tsc, plus `grep -rn "calendly\|notionize.consulting" app components`. Expected: no matches. Commit `feat(solutions): restyle solution pages with shared hero and pricing cards`.

### Task 9: Blog

**Files:** `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `components/renderNotionBlocks.tsx`, `lib/notion.ts` (console.log removal only). Create `components/renderNotionBlocks.test.ts`. Delete `components/BlogList.tsx`.

**Interfaces — Produces:** `groupListItems(blocks: BlockObjectResponse[]): Array<BlockObjectResponse | { type: 'list'; ordered: boolean; id: string; items: BlockObjectResponse[] }>`, exported from `components/renderNotionBlocks.tsx`.

- [ ] **Step 1:** Write failing tests:
  - given the block types [paragraph, bulleted, bulleted, numbered, paragraph], `groupListItems` returns 4 entries: paragraph, a list (ordered false, 2 items), a list (ordered true, 1 item), and paragraph
  - an empty input returns `[]`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement `groupListItems`. Render lists as `ul`/`ol`. Images render in a `relative aspect-video` wrapper with `fill` and `sizes="(min-width: 768px) 68ch, 100vw"`. Keep the rich-text rendering as it is.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Blog index:
  - `Section` with the title "Our blog"
  - the newest post (by `publishDate`) is a featured large card with a two-column image and text
  - the rest go in a grid of Cards with image zoom on hover, tag Badges and a mono date
  - remove `console.log(posts)` and the `console.log` in `lib/notion.ts`
  - handle zero posts with an empty-state Card
- [ ] **Step 6:** Post page:
  - `article` with `prose prose-lg max-w-[68ch] mx-auto`
  - cover hero with a gradient overlay
  - meta row (date · authors)
  - tag Badges
  - a "← All posts" link
  - optional reading-progress bar (client, `useScroll` `scaleX`)
- [ ] **Step 7:** Run eslint and tsc. Commit `feat(blog): featured layout, themed prose and notion image fix`.

### Task 10: Contact page and API hardening

**Files:** `app/contact/page.tsx`, `app/api/contact/route.ts`, `lib/contact.ts` (create or extend), `lib/escapeHtml.ts`, `lib/contact.test.ts`, `lib/escapeHtml.test.ts`. Delete `components/ContactForm.tsx`.

**Interfaces — Produces:**
- `CONTACT_EMAIL = 'notionizeconsulting@gmail.com'`
- `type ContactType = 'general' | 'audit' | 'template'`
- `parseContactType(value: string | null | undefined): ContactType`
- `escapeHtml(value: unknown): string`: `String(value ?? '')`, with `& < > " '` replaced by `&amp; &lt; &gt; &quot; &#39;`.

- [ ] **Step 1:** Write failing tests:
  - `escapeHtml('<script>alert("x")</script>')` returns `'&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'`
  - `escapeHtml("Tom & Jerry's")` returns `'Tom &amp; Jerry&#39;s'`
  - `escapeHtml(undefined)` returns `''`
  - `escapeHtml(42)` returns `'42'`
  - `parseContactType('audit')` returns `'audit'`, and `'template'` → `'template'`
  - `'automation'`, `'<x>'`, `null` and `undefined` all → `'general'`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement `lib/escapeHtml.ts` and `lib/contact.ts`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** In `route.ts`, escape every interpolated value in `html` (and `subject`): `name`, `email`, `message` (escape first, then replace `\n` with `<br>`), `contactType`, and the additional-field keys and values. Only `contactType` from `parseContactType` may appear in the subject. Leave the plain-text body, sender, recipient and response shape unchanged.
- [ ] **Step 6:** Restyle the Contact page:
  - two-column layout: left is the pitch plus method cards (email `CONTACT_EMAIL`, FAQ link, solutions links); right is the form in a `glass` card
  - tabs become a segmented control with a `layoutId` pill
  - inputs get floating labels and a `focus` ring
  - status messages animate in/out with `AnimatePresence`, using `role="status"` for success and `role="alert"` for errors
  - the initial tab comes from `parseContactType(searchParams.get('type'))`, using `useSearchParams` with the client part wrapped in `<Suspense>` in the page
  - fields, validation, payload (`...formData, contactType: activeTab`) and status logic stay identical
- [ ] **Step 7:** Run eslint and tsc. Commit `feat(contact): restyle contact page, tab deep-links, escape email html`.

### Task 11: Integration and verification (coordinator)

- [ ] **Step 1:** Run `npm test`, `npm run lint` and `npm run build`. Expected: all green.
- [ ] **Step 2:** Run `grep -rnE "\b(bg-white|gray-[0-9]|slate-[0-9])" app components --include=*.tsx | grep -v components/ui`. Expected: no matches, or only justified ones on the always-navy hero.
- [ ] **Step 3:** Run `npm run start`. Screenshot `/`, `/solutions/templates`, `/solutions/audits`, `/solutions/automation`, `/about`, `/faq`, `/blog`, one post and `/contact` at widths 375, 768 and 1440, in dark and light. Check for: no hydration warnings in the console; no theme flash on reload; transitions animate between pages; the carousel pauses on hover and when the tab is hidden; reduced-motion emulation stops the aurora, marquee and carousel auto-advance; the contrast spot check passes AA.
- [ ] **Step 4:** Send one live test submission through `/contact?type=audit` (permitted by the owner) and confirm a 200 response.
- [ ] **Step 5:** Fix any issues. Commit `chore: integration fixes`.
