# Agent instructions

This file is the default briefing for a new clone of `fun-clones` when the user has not pointed you at a specific existing project.

## What this repo is

`fun-clones` is a meta-repo. Each subdirectory is an independent UI clone. There is no root `package.json`, shared workspace, or monorepo task runner.

Current clones:

- `taskiva/` — local-first project dashboard
- `baseten/` — marketing-site clone and lesson path
- `grainflow/` — splash window with grain, strings, and fluid modes
- `grove/` — local-first Grove platform and Ask-screen lesson path

Read the top-level `README.md` and the clone's own `README.md` before changing code.

## If the user named a clone

Work only in that folder.

1. Read that clone's `README.md`.
2. Run install, test, and build from inside the clone, not from the repo root.
3. Keep the change inside that clone unless the user asked to update repo-level docs.
4. If you add a user-facing behavior, update that clone's README.

Do not refactor another clone to match the one you are editing.

## If the user did not name a clone

Do not guess which existing clone to modify.

1. Read `README.md` and list the current clones.
2. If the request clearly belongs to one clone, use that clone and say so.
3. If the request is to start something new, create a new clone. Follow the section below.
4. If it is still unclear, ask which clone to work on, or whether to start a new one.

Do not edit `taskiva/`, `baseten/`, or `grainflow/` just because they already exist.

## Starting a new clone

When the user wants a new clone and has not named an existing folder:

1. Pick a short lowercase folder name for the thing being cloned. Create that folder at the repo root.
2. Keep the clone self-contained: its own `package.json`, lockfile, `README.md`, source, tests, and Tauri app if it is a desktop clone.
3. Default stack, unless the user specifies otherwise:
   - Tauri 2 desktop shell
   - SolidJS 2
   - TypeScript
   - Vite
   - pnpm
4. Give the clone its own Vite port. Do not reuse 5173, 5174, or 5175.
5. Write a clone `README.md` with purpose, stack, commands, and what is out of scope.
6. Add the clone to the top-level `README.md` list.
7. Add tests for the clone's core behavior.
8. Verify the UI in the browser, and in the native window when the user asked for the desktop app.

Stay inside the new folder. Do not turn the repo into a shared workspace.

## Working rules

- Prefer the clone README and the user's latest request over these defaults.
- Match the clone's existing stack. Grainflow does not use Tailwind or Kobalte; Taskiva and Baseten do.
- Do not commit, push, or open a pull request unless the user asks.
- Do not commit `node_modules`, `dist`, `src-tauri/target`, `.venv`, `.env`, or local caches.
- On Linux, Tauri needs the system WebKitGTK packages already used by the other clones.
- After UI changes, check the affected screens, not only the first paint.
