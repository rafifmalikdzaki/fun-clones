# Apodex Flash

Learning clone of the public [apodex.com/flash](https://www.apodex.com/flash) product page for Apodex Flash 1.0, a (fictional) AI foundation model for scientific discovery. The original page is the reference; this rebuild matches its sections, typography, color system, and scroll motion with local code only.

Developed with **Mistral 5 Flash** (AI attribution allowed; see the top-level README "Developed with" table).

## Run

Use Node 22.24+ and pnpm 10. For desktop, install stable Rust and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS, including WebKitGTK 4.1 development headers on Linux.

```sh
cd apodex
pnpm install --frozen-lockfile
pnpm dev                 # http://localhost:5177
```

Alternatively run `pnpm tauri dev` from `apodex/`. It starts Vite itself; don't run both on port 5177. `pnpm test` runs the tests once, `pnpm build` checks types and produces `dist/`, and `pnpm tauri build` builds the frontend and native bundles.

Try the **Solutions** dropdown in the header, the **moon icon** to toggle dark mode (persisted in `localStorage` under `apodex.theme.v1`), scroll through the benchmark charts to see the bars grow, scroll the feature cards to see them stack, and open a **FAQ** question.

## Stack and architecture

See **[ARCHITECTURE.md](ARCHITECTURE.md)** for the complete bottom-up map:
every component inventoried with its label and props, the data/persistence
layers, all 14 design decisions with alternatives considered, and the import
layering rules.

- **React 19 + TypeScript** describe the page sections.
- **TanStack Router** maps the hash URL to the single-page site, so a refresh needs no server rewrite and the Tauri webview works unchanged.
- **Plain CSS** with design tokens in `src/style.css`; section styles in `src/sections/sections.css`. Light sections follow the theme; the hero, benchmarks, TRACES, pre-footer, and footer stay dark in both themes, like the original.
- **Libre Baskerville** (display serif), **DM Sans** (body), and **IBM Plex Mono** (labels) via Fontsource, matching the original's font pairing.
- **pnpm**, **Vite**, and **Prettier** install, serve, and format the frontend.
- **Tauri 2** opens a native window around the same web UI.
- **Vitest**, **jsdom**, and **Testing Library** cover content integrity, the FAQ accordion, routing, the theme toggle, and the nav dropdown.

All page copy, benchmark numbers, and pricing live as typed data in [src/content/site.ts](src/content/site.ts); components only render it. Decorative artwork (aurora band, flower, particle scatters, night-mountain scene, TRACES wave, ridge card) is original inline SVG/CSS approximating the original's Framer images. Chart model icons are abstract monograms, not the real vendor logos.

### Architecture

The clone is layered so each concern can be learned and changed in isolation:

```mermaid
flowchart TD
  Browser[Browser] --> UI[React entry main.tsx]
  Tauri[Tauri webview] --> UI
  UI --> Router[TanStack Router, hash history]
  Router --> Shell[Header + page + Footer]
  Shell --> Sections[Sections render typed content]
  Sections --> Content[src/content/site.ts data contracts]
  Header --> Theme[src/app/theme.ts persistence]
  Theme --> Storage[localStorage apodex.theme.v1]
  Sections --> Hook[src/hooks/useInView.ts]
  Hook --> IO[IntersectionObserver]
  Content --> Tests[Vitest: data, component, integration]
```

- **Content layer** (`src/content/site.ts`): every string, number, and table
  row as typed data with exported interfaces. Sections never hardcode copy.
- **App layer** (`src/app/`): the router (hash history so Tauri needs no
  server rewrites) and the theme module, the clone's small persistence layer
  with wrapped storage access.
- **Hook layer** (`src/hooks/useInView.ts`): the shared IntersectionObserver
  lifecycle, used by both Reveal and BarChart instead of duplicated logic.
- **Component layer** (`src/components/`): brand marks, Header, Footer,
  BarChart, Faq, Reveal, decorative scenes. Components receive data as props.
- **Section layer** (`src/sections/`): page sections in page order, composing
  components and content. Styles live beside them in `sections.css`; design
  tokens and shared styles live in `src/style.css`.

### Follow a change through the files

1. [src/main.tsx](src/main.tsx) loads fonts, global styles, and mounts the router.
2. [src/app/router.tsx](src/app/router.tsx) wraps the single route in the shell (Header, main, Footer) and assembles the page from sections.
3. [src/content/site.ts](src/content/site.ts) defines the data contracts; [src/content/site.test.ts](src/content/site.test.ts) locks the invariants (six charts, sorted bars, table matches charts).
4. To change the theme behavior, edit [src/app/theme.ts](src/app/theme.ts) only — the Header just calls `useTheme()`.
5. To change scroll-reveal timing, edit [src/hooks/useInView.ts](src/hooks/useInView.ts) once; Reveal and BarChart both follow.
6. Section markup lives in [src/sections/](src/sections/) with styles in [src/sections/sections.css](src/sections/sections.css); shared tokens and header/footer styles live in [src/style.css](src/style.css).

## Learn to rebuild it by hand

The [`learn/`](learn/) path walks through rebuilding this clone from an empty
folder, one concept at a time:

1. [Scaffold the project](learn/01-setup.md)
2. [Design tokens and theming](learn/02-tokens.md)
3. [Section layout system](learn/03-layout.md)
4. [Components and state](learn/04-components.md)
5. [Content as typed data](learn/05-data.md)
6. [Scroll motion and the useInView hook](learn/06-motion.md)
7. [Building the bar chart](learn/07-charts.md)
8. [Testing and the rebuild exercise](learn/08-testing.md)

## Scope and fidelity notes

- Benchmark values, the comparison table, specs, pricing, FAQ answers, and the
  six TRACES capability descriptions follow the public page captured in
  January 2027. FAQ answers were extracted by expanding each accordion on the
  live site; TRACES capability icons reproduce the original's inline SVGs.
- The TRACES title letters are interactive: hovering or clicking a letter dims
  the others and swaps the intro paragraph for that capability's panel, exactly
  like the original.
- Motion matches the original's behavior: scroll reveals, growing chart bars,
  the scroll-driven fanned card deck, drifting aurora blobs with film grain, twinkling
  starfields, drifting water caustics, a fluttering butterfly with particle
  trail, and animated dropdown/accordion transitions — all respecting
  `prefers-reduced-motion`.
- All links are local `#/` placeholders. There is no backend, auth, API call,
  or analytics; the clone does not talk to Apodex.
- The cookie consent banner and the original's photographic/canvas assets are
  out of scope; decorative artwork is original SVG/CSS approximation.

Out of scope: the rest of apodex.com (TRACES, pricing, blog, docs), real model behavior, and every external destination.
