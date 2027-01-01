# Grove

Local-first Grove platform for models, knowledge bases, deployments, and Ask Grove. This folder is the working app. The original Ask-screen rebuild path is still in [`learn/`](learn/01-setup.md).

Developed with **Grok / Cursor Auto** (AI attribution allowed; see the top-level README "Developed with" table).

The signed-in profile is **Jiro**. Change the display name in Settings; the Ask greeting follows it.

## Run

Use Node 22.24+ and pnpm 10. For desktop, install stable Rust and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS, including WebKitGTK 4.1 development headers on Linux.

```sh
cd grove
pnpm install --frozen-lockfile
pnpm dev                 # http://localhost:5176
```

Alternatively run `pnpm tauri dev` from `grove/`. It starts Vite itself; don't run both on port 5176. `pnpm test` runs the tests once, `pnpm build` checks types and produces `dist/`, and `pnpm tauri build` builds the frontend and native bundles.

Try **Staging** in the sidebar, open **Models**, pause a model, then **Ask Grove**. Send “Explain latency spike”. Open History, go Home, and reopen the thread. Search finds catalog items and chats. Notifications mark themselves read.

All replies, metrics, and catalog records are local. There is no login, model API, cloud sync, payment flow, or speech capture. Completed chats live under `grove.chats.v1`. Catalog changes live under `grove.catalog.v1`. Browser and desktop storage stay separate. Clearing site or webview data reseeds the catalog.

## Stack and architecture

- **React + TypeScript** describe the screens and catalog records.
- **TanStack Router** maps hash URLs to Home, Ask, and each sidebar page. A refresh does not need a server rewrite.
- **TanStack Query** caches the catalog and chats, tracks pending writes, and publishes successful local mutations.
- **Plain CSS**, bundled DM Sans, Lucide icons, and local SVG drawings provide the visuals.
- **pnpm**, **Vite**, and **Prettier** install, serve, and format the frontend.
- **Tauri 2** opens a native window around the same web UI. Chat and catalog logic stay in JavaScript.
- **Vitest**, **jsdom**, and **Testing Library** cover catalog mutations, Ask, and navigation.

```mermaid
flowchart TD
  Browser[Browser] --> UI[React entry]
  Tauri[Tauri webview] --> UI
  UI --> Router[TanStack Router]
  Router --> Shell[Shared shell]
  Shell --> Pages[Home and catalog pages]
  Shell --> Ask[Ask Grove]
  Pages --> Query[Query cache]
  Ask --> Query
  Query --> Catalog[Local catalog]
  Query --> Chats[Local chats]
  Catalog --> Storage[localStorage for this runtime]
  Chats --> Storage
```

### Follow a change through the files

1. [src/main.tsx](src/main.tsx) mounts Query and the hash router. [src/app/router.tsx](src/app/router.tsx) wraps every route in [Shell](src/features/shell/Shell.tsx).
2. [src/data/seed.ts](src/data/seed.ts) creates 12 models, 6 knowledge bases, and 8 deployments. [src/data/catalog.ts](src/data/catalog.ts) reads or seeds `grove.catalog.v1` and writes pauses, rollbacks, profile edits, and other local actions.
3. The sidebar counts and GPU meter come from that catalog. Selecting a space filters lists and Ask defaults.
4. Ask still saves threads in [src/data/chats.ts](src/data/chats.ts). Simulated replies read the selected model, failed deployments, PII documents, and audit events from the catalog.
5. Reloading reconstructs Query from localStorage.

## Learn the original Ask screen

1. [Mount the first component](learn/01-setup.md)
2. [Measure and lay out the shell](learn/02-layout.md)
3. [Extract components and render lists](learn/03-components.md)
4. [Control the composer](learn/04-state.md)
5. [Simulate a request with Query](learn/05-query.md)
6. [Persist and route conversations](learn/06-history.md)
7. [Test, package, and extend](learn/07-desktop.md)

Those lessons still rebuild the first Ask screen. This README describes the full local platform that grew from it.
