# 1. Scaffold the project

**Goal:** from an empty folder to a React + TypeScript + TanStack Router app
serving on its own port, with a Tauri 2 shell around it.

## Why these choices

- **Vite** gives instant dev feedback and a plain `dist/` for Tauri to wrap.
- **TanStack Router with hash history** (`createHashHistory`) means refreshes
  and deep links work with no server rewrite — required inside a Tauri webview,
  where there is no server at all.
- **TypeScript strict** catches contract mistakes at build time, before you
  ever open the browser.
- Each clone gets **its own port** so several clones can run side by side.

## Steps

1. Create `package.json` with React 19, `@tanstack/react-router`, Vite,
   TypeScript, Vitest, and `@tauri-apps/cli`. Scripts: `dev`, `build`
   (`tsc --noEmit && vite build`), `test` (`vitest run`), `tauri`.
2. `vite.config.ts` — pin the port so it never drifts:

   ```ts
   export default defineConfig({
     plugins: [react()],
     server: { strictPort: true, port: 5177, watch: { ignored: ["**/src-tauri/**"] } },
   });
   ```

3. `tsconfig.json` — `strict: true`, `jsx: "react-jsx"`, `moduleResolution: "Bundler"`.
4. `index.html` with `<div id="root">` and a module script pointing at
   `/src/main.tsx`.
5. `src/main.tsx` mounts the router:

   ```tsx
   createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
   ```

6. `src/app/router.tsx` — one root route rendering the shell, one child route
   at `/`. Register the router type so `Link`/`useNavigate` stay typed:

   ```ts
   declare module "@tanstack/react-router" {
     interface Register { router: typeof router }
   }
   ```

7. Tauri: `src-tauri/Cargo.toml` (`tauri = "2"`), `build.rs`,
   `src/main.rs` (`tauri::Builder::default().run(tauri::generate_context!())`),
   and `tauri.conf.json` with `beforeDevCommand: "pnpm dev"` and
   `devUrl` pointing at your Vite port.

## Verify

```sh
pnpm install
pnpm dev        # http://localhost:5177 shows your blank shell
pnpm tauri dev  # same UI in a native window
```

## Exercise

Add a second route `/about` rendering a heading, and a `Link` from the home
route to it. Confirm the hash URL changes (`#/about`) and that refresh keeps
you on the page — that is hash history doing its job.
