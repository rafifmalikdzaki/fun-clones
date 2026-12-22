# 05 — Routing

Tauri serves a static frontend, so the clone uses `@solidjs/router` with `hashHistory()`. A URL looks like `http://localhost:5174/#/pricing`.

## Shared templates

Several live URL families share one page:

- `/products/:slug` reads `src/content/products.ts`
- `/resources/customers/:slug` reads `src/content/customers.ts`
- `/blog/:slug` reads `src/content/blog.ts`
- `/articles/:slug` reads `src/content/articles.ts`
- `/talk-to-us/:variant` reads `src/content/talk.ts`

That is the first-principles routing lesson: the path is a key, the content module is the source, and the page is a template.

## Outbound stubs

Research, Docs, Log in, Status, GitHub, LinkedIn, and X stay inside the clone. Each stub names the live destination so the marketing chrome can keep working without leaving the desktop shell.

Next: [06-pages.md](./06-pages.md)
