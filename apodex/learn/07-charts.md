# 7. Building the bar chart

**Goal:** a data-driven bar chart with model-consistent colors, animated
growth, and rotated labels — no chart library.

## Scale from data

The tallest bar defines the scale; every other bar is a percentage of it:

```tsx
const max = Math.max(...chart.bars.map((b) => b.value));

<div
  className={`chart-bar chart-bar-${bar.model}`}
  style={{ height: inView ? `${Math.max((bar.value / max) * 100, 2)}%` : "0%" }}
/>
```

`Math.max(…, 2)` guarantees even the smallest value keeps a visible sliver.
Animating from `0%` to the target height is just a CSS `transition` on
`height` — the `inView` flag from lesson 6 triggers it.

## Model-consistent color

Color encodes *which model*, not *which position*, so a reader can track one
model across all six charts:

```css
.chart-bar-deepseek { background: #a9d3d1; }  /* teal */
.chart-bar-amazon   { background: #d9c9a8; }  /* tan */
.chart-bar-mistral  { background: #e8c4cc; }  /* pink */
.chart-bar-apodex   { background: linear-gradient(180deg, #5b8dd9, #437dc4 45%, #5b3a8c); }
```

The data carries `model: ModelKey`; the class name does the mapping. Adding a
new model means one union member, one CSS rule, one icon — no component edits.

## Rotated labels without overlap

Labels sit below each bar, rotated 45° from their column's center:

```css
.chart-model { position: relative; height: 152px; }
.chart-name {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: rotate(45deg);
  transform-origin: 0 0;
  white-space: nowrap;
}
```

Key insight: **parallel diagonal labels never collide** — each starts at its
own column center and they all run at the same angle. The `height` on
`.chart-model` must be tall enough for the longest label or it will overlap
the content below (this clone learned that the hard way at 118px).

## Gridlines behind the bars

```css
.chart-grid { position: absolute; inset: 0 0 152px 0; display: flex; flex-direction: column; justify-content: space-between; }
.chart-grid span { border-top: 1px dashed #d4dbe6; }
```

Absolutely positioned behind the columns, inset at the bottom by exactly the
label area height so gridlines stop where the bars stop.

## Accessibility

The figure carries an explicit label so screen readers and tests can find it:

```tsx
<figure className="chart" aria-label={`${chart.title} bar chart`}>
```

The underlying data table (the comparison table section) is the accessible
alternative to the visual chart — always provide one when you chart data.

## Exercise

1. Add horizontal gridline *values* (0, 25, 50, 75, 100% of max) along the
   left edge.
2. Add a `sort: "asc" | "desc"` prop to `BarChart` and render one chart
   ascending. What breaks in the invariant test from lesson 5? Should the test
   change, or the chart?
