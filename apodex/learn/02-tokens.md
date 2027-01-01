# 2. Design tokens and theming

**Goal:** one token sheet that drives every color, font, and spacing decision,
plus a light/dark theme switch that flips whole sections at once.

## The idea

Never hardcode a color in a component. Define **design tokens** as CSS custom
properties on `:root`, then reference them everywhere. Theming becomes a matter
of redefining tokens under a selector — no component changes.

```css
:root {
  --font-serif: "Libre Baskerville", Georgia, serif;
  --font-sans: "DM Sans Variable", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  --blue: #437dc4;
  --ink: #131414;      /* text on light */
  --paper: #fafcfe;    /* light section background */
  --card: #e9edf5;     /* raised surfaces */
  --line: #dbe2ec;     /* hairline borders */
  --muted: #5f6469;    /* secondary text */
}

[data-theme="dark"] {
  --ink: #fafcfe;
  --paper: #0b0d12;
  --card: #141a26;
  --line: #232c3c;
  --muted: #9aa3ad;
}
```

A section then uses `background: var(--paper); color: var(--ink);` and
automatically follows the theme. Sections that must **stay dark in both
themes** (the hero, footer) use fixed dark tokens instead of `--paper`.

## Fonts

Load fonts as npm packages so the clone works offline and in the Tauri
webview — no Google Fonts request at runtime:

```ts
import "@fontsource-variable/dm-sans";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/ibm-plex-mono/400.css";
```

The original page pairs a **display serif** (headlines), a **humanist sans**
(body), and a **mono** (eyebrow labels, table headers). Matching that pairing
is most of what makes a clone "feel" like the original.

## The theme module (persistence discipline)

Theme state is a persistence concern, so it lives in its own module
(`src/app/theme.ts`), not inside the Header component. Storage access is
wrapped in try/catch because private-mode browsers throw on `localStorage`:

```ts
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // storage unavailable; theme still applies for this session
  }
}
```

Components consume it through `useTheme()` and never touch storage directly.

## Exercise

1. Add a `--accent-soft` token used by exactly one component.
2. Add a third theme (`[data-theme="sepia"]`) that only redefines `--paper`
   and `--ink`, and a button that cycles light → dark → sepia. Notice that
   zero section CSS needed to change.
