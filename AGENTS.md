# Agent instructions

This file is the default briefing for a new clone of `fun-clones` when the user has not pointed you at a specific existing project.

## What this repo is for

`fun-clones` exists to teach its owner how to use different tech stacks, and to
serve as a reference for recreating each clone **by hand, without AI**. Every
clone must therefore be:

- **Educational.** Code reads as a teaching example: clear names, small
  modules, comments that explain *why* rather than *what*, and a `learn/`
  lesson path that walks through rebuilding the clone step by step (follow the
  format of `baseten/learn/` or `grove/learn/`).
- **Architecturally excellent.** Apply backend-engineering discipline (typed
  data contracts, tested invariants, persistence behind small dedicated
  modules, explicit error handling) and frontend-engineering discipline
  (component hierarchy, unidirectional data flow, design tokens, accessibility,
  and tests at data / component / integration levels). Extract shared hooks
  instead of duplicating logic, and keep content, persistence, routing, and
  presentation in separate layers.

## What this repo is

`fun-clones` is a meta-repo. Each subdirectory is an independent UI clone. There is no root `package.json`, shared workspace, or monorepo task runner.

Current clones:

- `taskiva/` — local-first project dashboard
- `baseten/` — marketing-site clone and lesson path
- `grainflow/` — splash window with grain, strings, and fluid modes
- `grove/` — local-first Grove platform and Ask-screen lesson path
- `apodex/` — Apodex Flash product page clone with benchmark charts
- `annotation/` — TypeScript CLI for offline Indonesian rating forms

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
4. Give the clone its own Vite port. Do not reuse a port already listed in the top-level `README.md` port table.
5. Write a clone `README.md` that explains how the clone works: its purpose, tech stack, architecture (with a module map or data-flow diagram), commands, and what is out of scope. It must also name the model used to develop the clone. AI attribution is allowed and expected — record it honestly (for example, "Developed with Mistral 5 Flash"). Add an `ARCHITECTURE.md` with a bottom-up map: full component inventory (name, label, props, state), the data/persistence layers, design decisions with alternatives considered, and import layering rules — follow `apodex/ARCHITECTURE.md`.
6. Write a `learn/` lesson path that teaches rebuilding the clone by hand, following the format of `baseten/learn/`: ordered lessons from setup through tokens, layout, components, data, motion, and testing, each with a hands-on exercise.
7. Add the clone to the top-level `README.md` clone list, port table, and "Developed with" model table.
8. Add tests for the clone's core behavior: data/invariant tests, component interaction tests, and at least one integration test through the router.
9. Verify the UI in the browser, and in the native window when the user asked for the desktop app.

Stay inside the new folder. Do not turn the repo into a shared workspace.

## Working rules

- Prefer the clone README and the user's latest request over these defaults.
- Match the clone's existing stack. Grainflow does not use Tailwind or Kobalte; Taskiva and Baseten do.
- Do not commit, push, or open a pull request unless the user asks.
- Do not commit `node_modules`, `dist`, `src-tauri/target`, `.venv`, `.env`, or local caches.
- On Linux, Tauri needs the system WebKitGTK packages already used by the other clones.
- After UI changes, check the affected screens, not only the first paint.
