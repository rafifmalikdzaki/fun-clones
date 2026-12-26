# Ask Grove

A local replica of the Ask Grove screen for learning React and TanStack by hand. This folder is the **finished reference**. [Start the rebuild in an empty folder](learn/01-setup.md) to practice without changing it.

## Run the reference

Use Node 22.24+ and pnpm 10. For desktop, install stable Rust and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS, including WebKitGTK 4.1 development headers on Linux.

```sh
cd grove
pnpm install --frozen-lockfile
pnpm dev                 # http://localhost:5176
```

Alternatively run `pnpm tauri dev` from `grove/`. It starts Vite itself; don't run both on port 5176. `pnpm test` runs the tests once, `pnpm build` checks types and produces `dist/`, and `pnpm tauri build` builds the frontend and native bundles.

Try **Staging → Explain latency spike**, edit the question, then press Enter (Shift+Enter inserts a line). Send a follow-up. Choose Home, then History to reopen the thread. Templates also fill the draft without sending it.

All replies and metrics are invented. No login, model calls, real data connectors, file uploads, voice recording, or additional dashboard pages. The source strip and disabled controls are visual references. The production indicator is a label, not a connection. Use sample text: completed chats are stored unencrypted under `grove.chats.v1` in localStorage until you clear site or webview data. Browser and desktop use separate storage; drafts are not saved.

## Stack and architecture

- **React + TypeScript** describe the UI and constrain the shapes of prompts, replies and props. React DOM mounts it in [index.html](index.html).
- **TanStack Router** maps hash URLs to screens. Only the thread ID goes in the URL. A refresh requests the same HTML without needing a server rewrite.
- **TanStack Query** caches the list, tracks pending/error states, and publishes a successful write to subscribers. Its in-memory cache is not persistent storage.
- **Plain CSS**, bundled DM Sans from Fontsource, Lucide icons and local SVG drawings provide the visuals. No external font or icon requests.
- **pnpm** locks JS packages; **Vite** and its React plugin serve and bundle the frontend. **Prettier** formats source (`pnpm exec prettier --write src`).
- **Tauri 2** uses Rust and Cargo to open a native window with the OS webview. In development it loads the Vite URL; packaged builds serve bundled assets. All chat logic stays in JavaScript. No custom Rust commands or database.
- **Vitest** runs assertions. **jsdom** supplies browser APIs in Node; **Testing Library** renders React and drives controls through user events.

```mermaid
flowchart TD
  Browser[Browser] --> UI[React entry]
  Tauri[Tauri webview] --> UI
  UI --> Router[TanStack Router]
  Router --> Ask[Ask screen]
  Ask --> Local[Draft and selected context]
  Ask --> Query[Query cache and send mutation]
  Query --> Data[Chat repository and mock replies]
  Data --> Storage[localStorage for this runtime]
```

### Follow a question through the files

1. [src/main.tsx](src/main.tsx) creates a Query client outside React so re-renders keep the same cache. [src/app/router.tsx](src/app/router.tsx) loads all chats once per query fetch and selects the one matching `#/chat/$id`, or shows the blank `#/` screen.
2. [Sidebar](src/features/ask/Sidebar.tsx), [Starters](src/features/ask/Starters.tsx) and [Composer](src/features/ask/Composer.tsx) share callbacks from [Ask](src/features/ask/Ask.tsx). Picking a suggestion changes the same `draft` as typing. Selecting a space updates both composer and header.
3. `submit` rejects empty or duplicate pending sends. `mutate` receives a snapshot of the draft, context and optional ID. The thread shows the question immediately and disables sending.
4. [src/data/chats.ts](src/data/chats.ts) waits 600 ms, reads stored chats, builds a deterministic reply and appends a turn. It writes the updated thread first in the list. A failed write leaves the draft available to retry.
5. On success `setQueryData` replaces the list with the saved result. The first send navigates to the new ID; follow-ups keep the same URL. Reloading reconstructs the cache from storage.

Layout lives in [src/style.css](src/style.css); [ask.css](src/features/ask/ask.css) handles the composer, log and dialog. Compare [vite.config.ts](vite.config.ts) with [src-tauri/tauri.conf.json](src-tauri/tauri.conf.json) for the port and build paths. [src-tauri/src/main.rs](src-tauri/src/main.rs) starts the native app.

## Rebuild by hand

1. [Mount the first component](learn/01-setup.md)
2. [Measure and lay out the shell](learn/02-layout.md)
3. [Extract components and render lists](learn/03-components.md)
4. [Control the composer](learn/04-state.md)
5. [Simulate a request with Query](learn/05-query.md)
6. [Persist and route conversations](learn/06-history.md)
7. [Test, package, and extend](learn/07-desktop.md)
