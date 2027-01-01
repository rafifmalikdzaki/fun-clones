# Grainflow

Splash-only desktop window. Static HTML and CSS paint first, then a Three.js animation runs. There is no later home screen.

Developed with **Grok / Cursor Auto** (AI attribution allowed; see the top-level README "Developed with" table).

A toggle on the splash switches between grain flow, the string streamlines, and a dye fluid. The fluid keeps its own drifting currents and also follows the pointer. Grain mode has count and size sliders. Shrinking the grains, or enlarging the window, raises the grain count in proportion.

Stack: Tauri 2, SolidJS 2, Vite 8, TypeScript, Three.js. No Tailwind, Kobalte, router, or SQLite.

## Commands

Run these from `grainflow/`:

```bash
pnpm install
pnpm dev
pnpm tauri dev
pnpm test
pnpm build
```

- `pnpm dev` serves the UI at http://localhost:5175
- `pnpm tauri dev` opens the native window
- `pnpm test` runs the Node Vitest checks

## Grain sprites

Warp, NumPy, SciPy, and Pillow can still path-trace sphere sprites offline. The live splash now draws lit Three.js spheres, so `public/sprites.jpg` is unused at runtime.

```bash
python3 -m venv .venv
.venv/bin/pip install warp-lang scipy pillow
.venv/bin/python tools/render_sprites.py
```

The renderer path-traces spheres with a BVH, 320 samples, 4 bounces, and thin-lens depth of field.

## Checks

Grain-flow tests cover near-zero divergence away from the walls, in-bounds grains, even spread, and pointer push. Fluid tests keep dye and velocity finite, confirm a pointer stroke adds dye on the same side of the canvas, and check that idle currents keep moving.
