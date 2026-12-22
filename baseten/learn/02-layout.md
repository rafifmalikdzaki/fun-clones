# 02 — Layout

Every in-clone route shares the same chrome: a sticky 72px header and a four-column footer.

## Header

The header is a single row:

1. Pixel-block **B** plus the `baseten` wordmark
2. Products, Security, Research, Resources, Customers, Pricing, Models
3. Docs, the pale Log in chip, and the split Get started button pushed to the right

Products and Resources open on hover on desktop and on click for touch. The Products menu is five illustrated cards. Resources stays a two-column list plus a featured post. `src/components/Header.tsx` rebuilds that structure from `src/content/nav.ts`.

On a narrow width the row collapses to a Menu button. The same links stay in the document so keyboard users can still reach them.

## Page grid

Content sits in `.wrap`, a centered column near 1368px. Home is a large left-aligned headline over a full-bleed dotted canvas. Product and library heroes use 80px titles. Pricing centers a 56px H1.

## Footer

The footer is black. Column titles are light pills. A lower row holds status, local SOC 2 / HIPAA marks, and GitHub, LinkedIn, and X. A huge `baseten` wordmark closes the page.

Next: [03-components.md](./03-components.md)
