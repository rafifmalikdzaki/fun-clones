# Taskiva

Local-first desktop clone of the Taskiva / Garnaco project dashboard.

Developed with **Grok / Cursor Auto** (AI attribution allowed; see the top-level README "Developed with" table).

Stack: Tauri 2, SolidJS 2, Vite 8, Tailwind CSS 4, Kobalte 2, SQLite via `@tauri-apps/plugin-sql`. Browser `pnpm dev` uses the same repository over an in-memory seed.

## Commands

Run these from `taskiva/`:

```bash
pnpm install
pnpm dev
pnpm tauri dev
pnpm test
pnpm build
```

- `pnpm dev` serves the UI at http://localhost:5173 with hash routing.
- `pnpm tauri dev` opens the native window. SQLite persists on disk.
- Sign in as Chris Studio if you log out. There is no remote auth.

## Notes

Overview matches the Garnaco Project dashboard. Other sidebar routes are real screens in the same visual language. Creating or completing a task updates Manage Task, the sidebar badge, Overview KPIs, and Active Deliverables.

Out of scope: cloud sync, real Meet, payments, installers.
