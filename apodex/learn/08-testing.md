# 8. Testing and the rebuild exercise

**Goal:** a test pyramid that catches real mistakes cheaply, then a checklist
for rebuilding the whole clone by hand.

## The pyramid

```
        /\
       /  \      integration: router renders the page, theme toggle, dropdown
      /----\
     /      \    component: FAQ accordion opens/closes, one answer at a time
    /--------\
   /          \  data: invariants — sorted bars, table matches charts, FAQs answered
  /------------\
```

**Data tests** (`src/content/site.test.ts`) run in milliseconds with no DOM.
They protect the facts: six charts, six bars each, sorted descending, table
agrees with charts, every FAQ has an answer.

**Component tests** (`src/components/Faq.test.tsx`) use Testing Library and
jsdom. They protect behavior through the user's interface — click the question,
assert `aria-expanded` and the answer's presence — not through internal state:

```tsx
await user.click(screen.getByRole("button", { name: first.q }));
expect(button.getAttribute("aria-expanded")).toBe("true");
expect(screen.getByText(first.a)).toBeDefined();
```

**Integration tests** (`src/app/router.test.tsx`) render the whole app through
the real router and protect the wiring: headings exist, all six charts render,
the theme toggle persists to `localStorage`, the dropdown opens on hover and
closes on Escape.

Two environment tricks make this work:

```ts
// @vitest-environment jsdom   (top of DOM-touching test files)
window.scrollTo = () => {};    (jsdom lacks it)
```

And because `useInView` falls back to visible when `IntersectionObserver` is
missing, jsdom tests see the final state of every animation — no mocking
needed. Design your hooks for testability and tests get simpler.

## What each level catches

| Mistake | Caught by |
| --- | --- |
| Chart bars out of order | data test |
| Table score drifts from chart | data test |
| FAQ opens two answers at once | component test |
| Theme toggle stops persisting | integration test |
| Dropdown never closes on Escape | integration test |
| A section fails to render | integration test |

## Rebuild exercise

Recreate the clone from an empty folder, in this order, without looking at
the implementation until you are stuck:

1. **Setup** — Vite + React + TS + TanStack Router on a fresh port (lesson 1).
2. **Tokens** — write the token sheet from the original page's colors and
   fonts; build the theme toggle first (lesson 2).
3. **Layout** — hero, then one two-column section, then the stats row
   (lesson 3).
4. **Data** — type the content contracts before rendering anything; write the
   sorted-bars invariant test (lesson 5).
5. **Components** — header with dropdown, footer, pills (lesson 4).
6. **Motion** — `useInView`, Reveal, then the scroll-driven fan (lesson 6).
7. **Charts** — one bar chart, then all six from data (lesson 7).
8. **Tests** — component test for the FAQ, integration test for the theme
   toggle (this lesson).

Stretch goals, in order of difficulty:

- Replace the CSS aurora blobs with a `<canvas>` particle field.
- Draw the TRACES wave with SVG `feTurbulence` instead of blurred paths.
- Add real sub-routes (`#/pricing`, `#/docs`) with their own sections.
- Persist the open FAQ question in the URL hash so it survives refresh.

## Definition of done

- `pnpm build` passes with `strict` TypeScript.
- `pnpm test` is green at all three levels.
- The page works in the browser **and** in `pnpm tauri dev`.
- Keyboard: every interaction reachable without a mouse; Escape closes
  overlays; `prefers-reduced-motion` respected.
