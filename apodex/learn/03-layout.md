# 3. Section layout system

**Goal:** a small set of layout primitives that every section composes, so no
section invents its own spacing or grid.

## The primitives

Three classes do most of the work in `src/style.css`:

```css
.section {
  padding: clamp(72px, 9vw, 126px) clamp(20px, 4vw, 48px);
}

.section-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 6vw, 96px);
  max-width: var(--container);
  margin: 0 auto;
  align-items: start;
}

.section-heading {
  font-family: var(--font-serif);
  font-size: clamp(30px, 3.6vw, 46px);
  line-height: 1.22;
}
```

Notice the pattern: **`clamp()` everywhere**. Fluid type and spacing mean the
page is responsive without a single media query for most sections. Reserve
media queries for structural changes (grids collapsing to one column).

## Section variants

Sections share structure but differ in surface, so variants are classes, not
new components:

```css
.section-light  { background: var(--paper); color: var(--ink); }
.section-dark   { background: var(--dark); color: var(--dark-text); }
.section-purple { background: linear-gradient(180deg, #3a2160, #241443); }
```

A section component then reads declaratively:

```tsx
<section className="section section-light intro">
  <div className="section-grid">
    <h2 className="section-heading">Built for science from day one</h2>
    <p className="section-body">…</p>
  </div>
</section>
```

## The two-column rhythm

Most sections on the original page use the same rhythm: **heading in one
column, supporting copy in the other**. Building that as one `.section-grid`
primitive (instead of per-section floats or flexbox guesses) is what keeps a
long page visually consistent.

Some sections invert the rhythm — the heading sits in the *right* column. The
clone does this by rendering an empty first grid cell:

```tsx
<div className="section-grid">
  <div />
  <div>
    <h2 className="section-heading">A research assistant for scientists</h2>
  </div>
</div>
```

## Exercise

1. Build a `StatsRow` primitive: `display: grid; grid-template-columns:
   repeat(3, 1fr)` where each cell has a `border-top: 1px solid var(--line)`.
   Use it for both the intro stats (200B / ~7B / Millions) and the pricing
   rates ($0.15 / $0.003 / $0.60) — one primitive, two sections.
2. Collapse `.section-grid` to one column below 900px and confirm every
   section still reads top-to-bottom in a sensible order.
