# 6. Scroll motion and the useInView hook

**Goal:** reveal-on-scroll, animated bars, and a scroll-driven card fan — built on
one shared hook instead of duplicated observer logic.

## The shared hook

Reveal animations and chart animations need the same thing: "has this element
scrolled into view?" That logic lives once, in `src/hooks/useInView.ts`:

```ts
export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);          // tests + old browsers: never hide content
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // one-shot: stop observing after first reveal
        }
      }
    }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
```

Three details worth stealing:

1. **Fallback to visible.** If the API is missing, content shows. A motion
   enhancement must never be the thing that hides your page.
2. **Disconnect after first reveal.** These are one-shot animations; leaving
   the observer attached wastes work on every scroll.
3. **Cleanup on unmount.** The returned function prevents leaks when routes
   change.

## Mapping state to CSS

Components stay dumb — they just map `inView` to a class:

```tsx
// Reveal.tsx
const { ref, inView } = useInView<HTMLDivElement>(0.12);
<div ref={ref} className={`reveal ${inView ? "reveal-shown" : ""}`}>
```

```css
.reveal        { opacity: 0; transform: translateY(26px); transition: opacity .7s, transform .7s; }
.reveal-shown  { opacity: 1; transform: none; }
```

The **transition lives in CSS**, not in JavaScript. JS decides *when*, CSS
decides *how* — that separation is what makes motion easy to tune.

## Staggering

Pass an index-based delay and the browser handles the rest:

```tsx
style={{ transitionDelay: `${i * 70}ms` }}
```

## The scroll-driven card fan

The feature cards stack as you scroll. The tempting approach is per-card CSS
sticky — and it fails in a subtle way worth knowing:

```css
.feature-card { position: sticky; top: calc(84px + var(--i) * 64px); }
```

Each sticky card is clamped against the deck **independently**. While the fan
forms this looks fine, but on exit the cards release one at a time and slice
through each other's titles (we measured rendered tops collapsing to
`25/53/53/25/25` mid-exit — half-covered glyphs). A still frame looks
broken; in motion it reads as cards colliding.

The fix is to treat the fan as **one scene** instead of five independent
stickies:

```css
.features-fan { position: sticky; top: 84px; }   /* one pinned viewport */
.feature-card { position: absolute; top: calc(var(--i) * var(--step)); }
```

```ts
// useStackFan.ts — rAF-throttled passive scroll listener
const p = clamp01((scrollY - stickStart) / (stickEnd - stickStart));
const entered = cards.map((_, i) => smooth((p - i * 0.14) / 0.3));
card.style.transform = `translateY(${(1 - e) * entryFrom}px) scale(${1 - 0.045 * covered})`;
```

The single sticky viewport pins, holds, and scrolls away **as a unit**, so the
exit is a clean group scroll. The hook only drives the entrance (each card
slides in from below the screen edge during its own progress window) and the
cover scale (cards already placed shrink slightly as later cards settle onto
them — the physical-deck look). Slot offsets are read back from CSS custom
properties so JS and CSS never disagree, and `prefers-reduced-motion` turns
the whole thing into a plain static list with CSS alone.

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}
```

Users who ask their OS for reduced motion get the final state immediately.

## Exercise

1. Make `useInView` support `once: false` (re-hide when scrolled out) and use
   it on one section. Notice how much observer bookkeeping that adds — most
   reveals should stay one-shot.
2. Build a `Stagger` component that wraps children and applies
   `transitionDelay` by index automatically, then refactor one section to use
   it.
