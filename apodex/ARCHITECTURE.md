# Apodex Flash — Architecture, bottom up

A complete map of this clone, from the lowest layer (design tokens) to the
top (page assembly), with every frontend component inventoried and every
architectural decision recorded.

**Read this first:** this clone is local-first — it has **no server backend**.
Its "backend" is the set of layers that own data, contracts, and persistence:
the content module (Layer 2), the theme module (Layer 3), and the shared hook
layer (Layer 4). Everything above them is frontend. The layering rules at the
end keep those concerns from leaking into each other.

```
Layer 7  App shell & routing        src/main.tsx, src/app/router.tsx
Layer 6  Sections (page order)      src/sections/*.tsx
Layer 5  Components                 src/components/*.tsx
Layer 4  Shared hooks               src/hooks/useInView.ts
Layer 3  Persistence (theme)        src/app/theme.ts
Layer 2  Data contracts & content   src/content/site.ts
Layer 1  Foundation (tokens, base)  src/style.css, fonts
Layer 0  Desktop shell              src-tauri/
```

---

## Layer 1 — Foundation: design tokens and base styles

**Files:** `src/style.css` (tokens + shared styles), `src/sections/sections.css`
(section-specific styles), fonts via Fontsource packages imported in
`src/main.tsx`.

### Token inventory

| Group | Tokens | Purpose |
| --- | --- | --- |
| Typography | `--font-serif`, `--font-sans`, `--font-mono` | Libre Baskerville (display), DM Sans (body), IBM Plex Mono (labels) — matches the original page's pairing |
| Accent | `--blue`, `--blue-deep`, `--blue-soft`, `--purple` | Brand blue `#437dc4`, hover state, highlight backgrounds, secondary accent |
| Light surface | `--ink`, `--paper`, `--card`, `--card-strong`, `--line`, `--muted`, `--muted-2`, `--nav-link` | Text, page background, raised surfaces, highlighted table row, hairlines, secondary text, nav links |
| Dark-fixed | `--dark`, `--dark-2`, `--dark-line`, `--dark-text`, `--dark-muted` | Sections that stay dark in **both** themes (hero, benchmarks, TRACES, pre-footer, footer) |
| Layout | `--container` | `1240px` content max-width |
| Dark theme | `[data-theme="dark"]` redefines the light-surface tokens | Flips every light section at once |

### Base primitives (shared classes)

| Class | What it provides |
| --- | --- |
| `.section` | Fluid vertical/horizontal padding via `clamp()` |
| `.section-light` / `.section-dark` / `.section-purple` | Surface variants |
| `.section-grid` | The two-column rhythm (heading one side, copy the other) |
| `.section-heading` / `.section-body` | Fluid type scale |
| `.section-body-quote` | Blue left-border blockquote treatment |
| `.pill` + `.pill-blue` / `-white` / `-dark` / `-outline` / `-small` | Button variants |
| `.reveal` / `.reveal-shown` | Scroll-reveal start/end states |
| `.eyebrow` / `.eyebrow-highlight` | Mono uppercase labels |
| `.wordmark`, `.flash-lockup` | Brand lockup typography |

### Decisions

- **CSS custom properties over Tailwind/CSS-in-JS.** Zero runtime, instant
  theme flipping (one attribute change re-tints the whole page), and the token
  sheet itself is a readable teaching artifact. Matches the `grove/` clone.
- **`clamp()` for all fluid type/spacing.** Most of the page is responsive
  with no media queries; media queries are reserved for structural changes.
- **Fontsource over a font CDN.** The clone works offline and inside the Tauri
  webview with no network requests.

---

## Layer 2 — Data contracts and content (the data "backend")

**File:** `src/content/site.ts`. No imports — the bottom of the dependency
graph. Every string, number, and table row on the page lives here; components
never hardcode copy.

### Exported contracts

| Export | Kind | Description |
| --- | --- | --- |
| `NavColumn` | interface | `{ heading, links: { label, external? }[] }` — one dropdown column |
| `NavItem` | interface | `{ label, columns? }` — one header nav entry |
| `ModelKey` | type union | `"apodex" \| "deepseek" \| "amazon" \| "mistral"` — drives bar color + icon mapping |
| `Bar` | interface | `{ model, name, value, display }` — one chart bar |
| `Chart` | interface | `{ id, title, bars: Bar[] }` |
| `ChartRow` | interface | `{ charts: Chart[], note }` — one or two charts plus an explanatory note |
| `FaqGroup` | interface | `{ category, questions: { q, a }[] }` |

### Exported data

| Export | Contents |
| --- | --- |
| `nav` | 3 nav items (Solutions with 3 columns, Resources, Pricing) |
| `hero` | Headline lines, subhead, body, two CTA labels |
| `intro` | Heading, body, 4 disciplines, 3 stats |
| `chartIntro` | Benchmarks section heading + body |
| `chartRows` | 4 rows → 6 charts (FrontierPhysics, Terminal-Bench 4.1, Terminal-Bench-Science 0.1, AutomationBench, FrontierCode 2.0, AA Index), each with 6 bars and a note |
| `compareTable` | 8 columns × 6 rows, `highlightRow: 0` (Apodex), footnote |
| `specs` | 6 spec rows (Model row flagged `isModel` to render the lockup) |
| `pricing` | Heading, body, 3 rates, footnote |
| `evidence` | Heading + body |
| `features` | Heading, body, 5 cards |
| `reproduce` | Heading + 2 paragraphs |
| `traces` | Heading, body, eyebrow, card body, actions note, CTA, **6 capabilities** (glyph, name, description, icon key) |
| `about` | Heading, paragraphs, CTA |
| `availability` | Eyebrow, heading, body, 3 CTA labels |
| `faqs` | 4 groups, 13 questions with answers extracted from the live accordions |
| `preFooter` | Tagline lines + CTA |
| `footer` | Tagline, brand links, 4 link columns, copyright, socials |

### Decisions

- **`value` (number) vs `display` (string) on `Bar`.** The chart scales by the
  number and labels with the string, so `4.00%` and `31.00` (AA Index has no
  percent sign) both work without parsing or formatting logic in components.
- **`ModelKey` union instead of per-bar colors.** Color encodes *which model*,
  so a reader can track one model across all six charts. Adding a model =
  one union member + one CSS rule + one icon; no component edits.
- **Content as data, not JSX.** One edit point for copy; invariants
  (sorted bars, table matches charts) are testable without a DOM — see
  `src/content/site.test.ts`.
- **FAQ answers are the real ones**, extracted by expanding each accordion on
  the live site with synthetic mouse events (Framer accordions ignore
  programmatic `.click()`). Answers keep their bullet-list newlines and render
  with `white-space: pre-line`.

---

## Layer 3 — Persistence: the theme module

**File:** `src/app/theme.ts`. The clone's entire persistence layer.

| Export | Kind | Role |
| --- | --- | --- |
| `THEME_KEY` | const | `"apodex.theme.v1"` — namespaced, versioned storage key |
| `Theme` | type | `"light" \| "dark"` |
| `readTheme()` | function | Reads storage; falls back to `"light"` on any error |
| `applyTheme(theme)` | function | Sets `document.documentElement.dataset.theme` + persists; storage wrapped in try/catch |
| `useTheme()` | hook | `{ theme, toggle }` — state + effect + memoized callback |

### Decisions

- **Persistence behind a module, not inside a component.** The Header consumes
  `useTheme()`; storage details never leak into JSX. Private-mode browsers
  throw on `localStorage` — the try/catch keeps the theme working per-session.
- **`data-theme` attribute + CSS variables over JS style injection.** One
  attribute change re-tints every section with zero React re-renders.
- **Versioned key (`v1`).** A future schema change can migrate or namespace
  without colliding with old data — the same habit as versioned API payloads.

---

## Layer 4 — Shared hooks

**Files:** `src/hooks/useInView.ts`, `src/hooks/useStackFan.ts`.

| Export | Signature | Role |
| --- | --- | --- |
| `useInView` | `<T extends HTMLElement>(threshold = 0.12) → { ref, inView }` | One-shot IntersectionObserver lifecycle |
| `useStackFan` | `<T extends HTMLElement>() → ref` | Scroll-driven feature-card fan (see decision 9) |

Behavior contract:

1. Falls back to `inView: true` when the API is missing (jsdom, old browsers)
   — a motion enhancement must never hide content.
2. Disconnects after the first intersection — reveals are one-shot.
3. Cleans up on unmount.

**Consumers:** `Reveal` (threshold 0.12) and `BarChart` (threshold 0.25).

**Decision:** extracted after both consumers had duplicated the observer
logic. One place to fix timing, fallback, and cleanup; tests need no
IntersectionObserver mock because of the fallback.

`useStackFan` measures the deck once (and on resize / `document.fonts.ready`),
then writes card transforms from scroll progress inside a rAF-throttled
passive scroll listener. It reads slot offsets back from CSS custom
properties so JS and CSS never disagree, compensates each covered card's body
text via a `--k` custom property, and clears every inline style when
`prefers-reduced-motion` changes — CSS then renders a plain static list.

---

## Layer 5 — Frontend components (complete inventory)

**Directory:** `src/components/`. Components receive data as props and hold
only the state their interaction owns.

### Brand marks — `Logo.tsx`

| Component | Label on page | Props | Notes |
| --- | --- | --- | --- |
| `MountainMark` | Apodex mountain-peaks logo (header, footer, lockups) | `size?`, `className?` | Inline SVG, `currentColor`, `aria-hidden` |
| `Sparkle` | Four-point star (logo accent, copyright mark) | `size?`, `className?` | Inline SVG |
| `Wordmark` | "Apodex / Discoverative Intelligence" header brand | `className?` | Composes `MountainMark` + type |
| `FlashLockup` | "△ Apodex **Flash**" lockup (hero, specs table, pre-footer) | `size: "large" \| "small"` | "Flash" uses gradient text via `background-clip` |
| `ModelIcon` | Monogram under each chart bar | `model`, `size?` | Abstract per-family marks (mountain, whale, peaks, smile) — not real vendor logos |

### Layout & navigation

| Component | File | Label on page | Props | State |
| --- | --- | --- | --- | --- |
| `Header` | `Header.tsx` | Sticky top bar: brand, Solutions/Resources/Pricing dropdowns, Sign in pill, theme toggle | none | `openMenu` (which dropdown); theme via `useTheme()` |
| `Footer` | `Footer.tsx` | Dark footer: brand column + Solutions/Models/Community/Terms columns, copyright, social icons | none | none (`SocialIcon` is an internal helper) |

`Header` dropdown behavior (the interaction state machine): hover opens,
pointer-leave closes, click toggles (touch), Escape closes, outside
`pointerdown` closes, and an invisible `::before` bridge lets the pointer
cross the trigger↔dropdown gap without closing.

### Data display

| Component | File | Label on page | Props | State |
| --- | --- | --- | --- | --- |
| `BarChart` | `BarChart.tsx` | Six benchmark bar charts (value labels in bars, monogram + 45° rotated names below) | `chart: Chart` | `inView` via `useInView(0.25)` — drives grow-from-zero animation |
| `Faq` | `Faq.tsx` | FAQ accordion: category labels left, questions with `+` icons right | none (reads `faqs` from content) | `open: string \| null` — one answer at a time |

### Motion & decoration

| Component | File | Label on page | Props | Notes |
| --- | --- | --- | --- | --- |
| `Reveal` | `Reveal.tsx` | Fade-lift-on-scroll wrapper used across all sections | `children`, `className?`, `delay?` | Maps `useInView` to CSS classes; transition lives in CSS |
| `Particles` | `Particles.tsx` | Blue dot-scatter decorations (intro, specs, features, availability, FAQ) | `seed?`, `count?`, `className?` | Deterministic PRNG (mulberry32) — stable across reloads and tests |
| `Aurora` | `Scenes.tsx` | Blurred color-blob band between hero and intro | none | CSS radial gradients + `blur()` + `screen` blending, SVG `feTurbulence` film grain, slow drift keyframes |
| `NightMountains` | `Scenes.tsx` | Pre-footer night valley with glowing sparkle star | none | Layered SVG ridge silhouettes + radial star glow; stars twinkle via CSS |
| `TracesWave` | `Scenes.tsx` | Deep-blue water caustics inside the TRACES card | none | Two `feTurbulence` layers (anisotropic noise → steep alpha → steel-blue streaks) drifting on independent CSS animations |
| `RidgeCard` | `Scenes.tsx` | Mountain line-art card in the availability section | none | SVG ridge lines + "△ Flash" lockup overlay |
| `Butterfly` | `Scenes.tsx` | Line-art butterfly with particle trail at the features deck's right edge | `className?` | Gradient-stroke SVG wings + deterministic trail dots; CSS flutter animation |
| `Flower` | `Scenes.tsx` | Stippled botanical bouquet in the intro | `className?` | Dotted-stroke (`stroke-dasharray`) petals, wheat grains, grass; pointillist style matching the original |
| `Starfield` | `Scenes.tsx` | Twinkling stars behind the hero | `className?` | Deterministic star positions, per-star CSS twinkle delays |
| `CapabilityIcon` | `CapabilityIcon.tsx` | Circular icons in the TRACES capability panel | `icon`, `size?` | Six stroke SVGs reproduced from the original's inline icon paths |

---

## Layer 6 — Sections (page order)

**Directory:** `src/sections/`. Sections are **stateless** — pure functions of
content data. Styles live in `src/sections/sections.css` in the same order.

| # | Section | File | Content source | Composes |
| --- | --- | --- | --- | --- |
| 1 | `Hero` | `Hero.tsx` | `hero` | `FlashLockup`, `Reveal`, `Aurora` |
| 2 | `Intro` | `Intro.tsx` | `intro` | `Reveal`, `Particles`, `Sparkle`, flower SVG |
| 3 | `Benchmarks` | `Benchmarks.tsx` | `chartIntro`, `chartRows` | `BarChart` ×6, `Reveal`, sunset strip |
| 4 | `CompareTable` | `Benchmarks.tsx` | `compareTable` | `Reveal`, scrollable table, highlighted row |
| 5 | `Specs` | `Details.tsx` | `specs` | `Reveal`, `Particles`, `FlashLockup` |
| 6 | `Pricing` | `Details.tsx` | `pricing` | `Reveal`, 3 rate stats |
| 7 | `Evidence` | `Details.tsx` | `evidence` | `Reveal`, quote treatment |
| 8 | `Features` | `Features.tsx` | `features` | `Reveal`, `Particles`, `useStackFan` scroll-driven card fan |
| 9 | `Reproduce` | `Features.tsx` | `reproduce` | `Reveal`, light→dark gradient |
| 10 | `Traces` | `Traces.tsx` | `traces` | `Reveal`, `TracesWave`, **interactive glyph selector** (letters are buttons; hover/click swaps in the capability panel), CTA row |
| 11 | `About` | `Traces.tsx` | `about` | `Reveal`, quote + outline pill |
| 12 | `Availability` | `Closing.tsx` | `availability` | `Reveal`, `Particles`, `RidgeCard`, 3 pills |
| 13 | `FaqSection` | `Closing.tsx` | `faqs` (via `Faq`) | `Reveal`, `Particles`, `Faq` |
| 14 | `PreFooter` | `Closing.tsx` | `preFooter` | `NightMountains`, `FlashLockup`, `Reveal` |

---

## Layer 7 — App shell and routing

**Files:** `src/main.tsx`, `src/app/router.tsx`.

- **`main.tsx`** — imports fonts, `style.css`, `sections.css`; mounts
  `<RouterProvider>` into `#root`. The only file that knows about global CSS
  order.
- **`router.tsx`** — root route renders the shell (`Header` + `<main>` +
  `Footer`); a single `/` route assembles the 14 sections in page order.
  `createHashHistory()` so refreshes and deep links need no server rewrite —
  required inside the Tauri webview. The `Register` module augmentation keeps
  `Link`/`useNavigate` fully typed.

**Decision:** one route, not many. The original is a single scrolling page;
adding routes would be invention, not cloning. Hash history (not browser
history) because there is no server to rewrite URLs.

---

## Layer 0 — Desktop shell

**Directory:** `src-tauri/`.

| File | Role |
| --- | --- |
| `Cargo.toml` | `tauri = "2"`, `tauri-build = "2"` |
| `build.rs` | `tauri_build::build()` |
| `src/main.rs` | `tauri::Builder::default().run(tauri::generate_context!())` |
| `tauri.conf.json` | `beforeDevCommand: "pnpm dev"`, `devUrl: http://localhost:5177`, `frontendDist: ../dist`, window 1280×800, identifier `local.funclones.apodex` |
| `Cargo.lock` | Pinned from `taskiva/`'s lockfile |
| `icons/` | Window icons (placeholder marks reused from grove) |

**Decision — lockfile provenance:** a fresh resolve pulled crates requiring
rustc 1.97 while this machine runs 1.95 (grove's own lock has the same
drift). Taskiva's lock pins compatible versions, so it was reused with the
root package renamed. Recorded here so the next clone starts from a known-good
lock instead of rediscovering the failure.

---

## Testing architecture (three levels)

| Level | File | Protects | Runs |
| --- | --- | --- | --- |
| Data / invariants | `src/content/site.test.ts` | 6 charts × 6 bars, sorted descending, table agrees with charts, FAQs answered, nav/specs/pricing populated | ms, no DOM |
| Component | `src/components/Faq.test.tsx` | Accordion opens/closes, one answer at a time, `aria-expanded` | jsdom + Testing Library |
| Integration | `src/app/router.test.tsx` | Page renders all headings + 6 charts, highlighted row, theme toggle persists, dropdown hover/Escape | jsdom through the real router |

Environment tricks: `// @vitest-environment jsdom` per DOM-touching file;
`window.scrollTo` stubbed; `useInView`'s visible-fallback means animations
need no mocking.

---

## Design decisions (summary)

| # | Decision | Alternatives | Why |
| --- | --- | --- | --- |
| 1 | TanStack Router, hash history | Browser history, no router | Tauri webview has no server; hash URLs survive refresh |
| 2 | Plain CSS + token sheet | Tailwind, CSS-in-JS | Zero runtime, instant theming, readable as a teaching artifact; matches grove |
| 3 | Content as typed data module | Copy inline in JSX | Single edit point; invariant tests without a DOM |
| 4 | No TanStack Query | Add it "because TanStack" | No async data exists on a static marketing page; adding it would be cargo cult |
| 5 | Local-first, no backend | Mock API server | Repo philosophy: clones never talk to the original product; links are placeholders |
| 6 | Shared `useInView` hook | Per-component observers | DRY; one place for fallback/cleanup; testable without mocks |
| 7 | Theme via `data-theme` + CSS vars | JS style injection | No re-render; whole-page re-tint from one attribute |
| 8 | Inline SVG artwork | Image assets | `currentColor` theming, offline, no binary files, resolution-independent |
| 9 | Scroll-driven card fan: one sticky viewport + JS transforms (`useStackFan`) | Per-card CSS `position: sticky` | Per-card sticky clamps each card against the deck independently, so on exit the cards release one at a time and slice through each other's titles (measured: rendered tops collapsed to 25/53/53/25/25 mid-exit). A single sticky fan viewport pins, holds, and scrolls away *as a unit*; the hook only drives entry transforms and cover scale, so the exit is a clean group scroll. Reduced motion gets a static list from CSS alone |
| 10 | Fontsource fonts | Google Fonts CDN | Offline + webview-safe |
| 11 | Vitest + Testing Library | Jest, Playwright-only | Matches repo; fast data tests + real-DOM component tests |
| 12 | Lockfile reused from taskiva | Fresh resolve | Fresh resolve demands rustc 1.97; machine has 1.95 |
| 13 | `value`/`display` split on `Bar` | Format at render time | Percent and non-percent charts coexist without parsing |
| 14 | FAQ answers extracted from the live site | Reconstruct from page facts | Synthetic mouse events expand the Framer accordions; real answers keep their bullet formatting |
| 15 | TRACES letters as buttons | Static title text | The original's title letters are the capability selector (hover previews, click pins via `aria-pressed`); reproduced with `hovered ?? pinned` state |
| 16 | SVG/CSS artwork approximating canvas assets | Ship the original images | Repo philosophy: original artwork, no copied assets; `feTurbulence` caustics + grain approximate the canvas particle fields |
| 17 | `--blue-button` darkened to `#3f76bc` for filled pills only | Keep the source blue `#437dc4` everywhere | `#437dc4` on white is 4.23:1 — below WCAG AA for normal text; `#3f76bc` reaches 4.64:1. Accents, links, and borders keep the source blue; only filled-button backgrounds (white text) use the darkened token |
| 18 | Global `:focus-visible` ring + labeled scroll regions | UA default focus ring | The UA ring is near-black and invisible on the dark sections; `--blue-button` keeps ≥ 3:1 on both paper and dark surfaces. `.chart-scroll` gets `tabIndex=0` + `role="region"` + label so the mobile horizontal scroll is an intentional, announced keyboard stop |
| 19 | Hamburger menu under 900px | Desktop nav rows squeezed onto mobile | The source site switches to a hamburger at mobile widths; reproduced with `aria-expanded`/`aria-controls`, Escape and outside-click close, focus returned to the toggle |

## Layering rules (import discipline)

```
main.tsx ──────► router.tsx ──────► sections ──────► components ──────► hooks
   │                  │                  │                │               │
   │                  │                  └──────────────► content ◄───────┘
   │                  └──────────────────► theme (app)
   └──────────────────► style.css, sections.css, fonts
```

- `content/` imports **nothing** — bottom of the graph.
- `hooks/` imports only React.
- `components/` import content **types**, hooks, and each other (Logo ←
  Header/Footer/BarChart).
- `sections/` import content, components, hooks — never app modules.
- `app/` (router, theme) sits at the top; only `main.tsx` and components that
  own persistence UI (Header) touch it.
- No circular imports; the mermaid diagram in `README.md` shows the same
  structure as a data flow.
