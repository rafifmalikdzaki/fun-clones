# fun-clones

A collection of local UI clones. Each clone lives in its own folder and is a self-contained app: its own dependencies, README, tests, and desktop shell.

This repo is a workshop for rebuilding familiar interfaces and motion studies on a shared local stack. The clones are for learning and local use. They are not the original products, and they do not talk to those products' backends.

## Clones

- [`taskiva/`](./taskiva/) — Taskiva / Garnaco project dashboard. Tauri 2, SolidJS 2, Tailwind, Kobalte, SQLite.
- [`baseten/`](./baseten/) — Baseten public marketing site, plus a first-principles lesson path in `baseten/learn/`.
- [`grainflow/`](./grainflow/) — Splash-only window with Three.js grain flow, string streamlines, and a dye fluid that keeps moving on its own.
- [`grove/`](./grove/) — Local-first Grove platform with models, knowledge bases, deployments, Ask Grove, React, TanStack Router and Query, Tauri 2, and a [hands-on Ask rebuild guide](./grove/learn/01-setup.md).
- [`apodex/`](./apodex/) — Apodex Flash product page clone: benchmark charts, comparison table, pricing, FAQ accordion, dark mode. React, TanStack Router, Tauri 2, and a [learn-to-rebuild path](./apodex/learn/01-setup.md).
- [`annotation/`](./annotation/) — TypeScript CLI for generating offline Indonesian rating forms with undo, review, and JSONL export. No desktop shell or server required.

## How to run a clone

Work inside the clone directory. Do not install or run from the repo root.

```bash
cd taskiva   # or baseten, grainflow, grove
pnpm install
pnpm dev
pnpm tauri dev
pnpm test
pnpm build
```

- `pnpm dev` serves that clone's Vite UI in the browser.
- `pnpm tauri dev` opens the native window.
- Each clone README lists its port, stack, and checks.

Default Vite ports:

| Clone | Port |
| --- | --- |
| Taskiva | 5173 |
| Baseten | 5174 |
| Grainflow | 5175 |
| Grove | 5176 |
| Apodex | 5177 |

## Developed with

AI attribution is allowed and recorded per clone. Each clone's own README also
names the model that developed it.

| Clone | Model used to develop it |
| --- | --- |
| Taskiva | Grok / Cursor Auto |
| Baseten | Grok / Cursor Auto |
| Grainflow | Grok / Cursor Auto |
| Grove | Grok / Cursor Auto |
| Annotation | Grok / Cursor Auto |
| Apodex | Mistral 5 Flash |

## Agent instructions

If you are a coding agent and the user did not name a clone, follow [`AGENTS.md`](./AGENTS.md).
