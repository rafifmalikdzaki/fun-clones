# Baseten

Learning clone of the public [baseten.co](https://www.baseten.co/) marketing site.

Developed with **Grok / Cursor Auto** (AI attribution allowed; see the top-level README "Developed with" table).

The finished site is the reference. The lesson path in [`learn/`](./learn/) shows how to rebuild it from tokens, layout, components, motion, and routing.

Stack: Tauri 2, SolidJS 2, Vite 8, Tailwind CSS 4, Kobalte 2, Transitions.dev CSS. Hash routing keeps the desktop shell working. Page content lives in typed modules under `src/content/`. There is no SQLite.

Beausite Classic is Baseten’s commercial face. This clone names that, then uses Schibsted Grotesk and matches live size, weight, and tracking.

## Commands

Run these from `baseten/`:

```bash
pnpm install
pnpm dev
pnpm tauri dev
pnpm test
pnpm build
```

- `pnpm dev` serves the UI at http://localhost:5174
- `pnpm tauri dev` opens the native window
- Forms stay local and do not call Baseten

## Learn

1. [Tokens](./learn/01-tokens.md)
2. [Layout](./learn/02-layout.md)
3. [Components](./learn/03-components.md)
4. [Motion](./learn/04-motion.md)
5. [Routing](./learn/05-routing.md)
6. [Pages](./learn/06-pages.md)
7. [Rebuild exercise](./learn/07-rebuild.md)

Out of scope: the real Baseten app, docs, every historical blog post, every model-detail URL, and the Inference Engineering book chapters.
