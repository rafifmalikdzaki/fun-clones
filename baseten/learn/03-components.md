# 03 — Components

The marketing site is a small set of repeated parts.

## Buttons

Primary and secondary buttons are split controls in `src/components/Button.tsx`: label cell, then a 36px chevron cell. Hover nudges the chevron. Ghost is reserved for text-like actions.

## Isometric canvas

Live Baseten draws dotted isometric art on canvas. This clone recreates that locally in `src/components/IsoCanvas.tsx`. Variants cover the home tiles, product buildings, security city, library objects, metrics bars, and the product-page grid. The art is drawn here; it is not a copied production bundle.

## Cards

Home product cards sit on the isometric field. Library cards use a dotted ground, publisher, category, and **View model**. A product page is **data plus one template**: `src/content/products.ts` feeds `src/pages/Product.tsx`.

## Tables

Pricing tables are plain HTML tables with tabular numbers, hairline chrome, and pale table heads. Helpers in `src/lib/pricing.ts` exist so tests can check missing prices and hourly conversion without rendering the page.

## Mega menu

The Products menu is a button plus five illustrated cards. Open state lives in the header. Resources keeps list rows with the learn-more hover recipe.

## Forms

Talk-to-us variants share `TalkForm`. Submit shows a local confirmation. Nothing is posted to Baseten.

Next: [04-motion.md](./04-motion.md)
