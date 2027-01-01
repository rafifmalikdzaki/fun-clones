# 4. Components and state

**Goal:** a clean component hierarchy — brand marks, pills, header, footer —
with state kept as low and as small as possible.

## Hierarchy

```
app shell (router)
├── Header        state: openMenu, theme (via useTheme)
├── sections      state: none — pure functions of content data
│   ├── Hero, Intro, Benchmarks, …
│   └── components: Reveal, BarChart, Faq, Particles, scenes
└── Footer        state: none
```

Sections hold **no state**. They render typed content. Interactive state lives
only in the components that own the interaction (Header owns the dropdown,
Faq owns the open question). This is unidirectional data flow: content flows
down as props, events flow up as callbacks.

## Brand marks as inline SVG

Logos are React components returning inline SVG, so they inherit `currentColor`
and need no image files:

```tsx
export function MountainMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M3 24 L12 8 L17 17 L21 11 L29 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
```

`aria-hidden="true"` on decorative SVGs keeps screen readers focused on the
text alternatives.

## Variant styling without a library

Pills are one component class with variant classes, not five components:

```css
.pill { border-radius: 999px; padding: 13px 28px; … }
.pill-blue    { background: var(--blue); color: #fff; }
.pill-outline { background: transparent; border-color: color-mix(in srgb, var(--ink) 28%, transparent); }
```

```tsx
<a className="pill pill-blue" href="#/">Try Apodex Flash 1.0</a>
```

## Dropdown state done carefully

The header dropdown is a small state machine worth studying
(`src/components/Header.tsx`):

- `openMenu: string | null` — which menu is open, if any
- `onPointerEnter` opens, `onPointerLeave` closes (desktop hover)
- `onClick` toggles (touch devices have no hover)
- `Escape` and outside `pointerdown` close (keyboard + click-away)
- an invisible `::before` bridge spans the gap between trigger and dropdown so
  the pointer can cross without triggering `pointerleave`

Every one of those exists because a real user hit the missing case. When you
build your own dropdown, write the list of ways it can be dismissed **first**.

## Exercise

1. Add a `pill-ghost` variant (transparent, no border, underline on hover) and
   use it for the footer links.
2. Give the FAQ accordion (next lesson's data) a second open question at once
   by changing `open: string | null` to `open: Set<string>`. Notice how little
   else changes — that is the payoff of small, local state.
