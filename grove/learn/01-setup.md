# 1. Mount a greeting

Keep the [reference](../README.md) running on 5176. In a terminal **outside the repository**, start with an empty folder. Use 5177 for practice so the two windows can stay side by side.

```sh
mkdir grove-practice
cd grove-practice
pnpm init
pnpm add react react-dom @tanstack/react-router @tanstack/react-query lucide-react @fontsource-variable/dm-sans
pnpm add -D vite @vitejs/plugin-react typescript @types/react @types/react-dom vitest jsdom @testing-library/react @testing-library/user-event @tauri-apps/cli
mkdir src
```

**Type it.** Set `"type": "module"` in `package.json`. Type the scripts from [package.json](../package.json), then the compiler options from [tsconfig.json](../tsconfig.json). Write [vite.config.ts](../vite.config.ts) with port **5177**. In `index.html` add a `div` with ID `root` and a module script pointing to `/src/main.tsx`. Now write that file:

```tsx
import { createRoot } from "react-dom/client";

function Ask() {
  return <h1>Ask about your models, Yasir.</h1>;
}

createRoot(document.getElementById("root")!).render(<Ask />);
```

**Hint.** The HTML supplies a real DOM element. JSX describes what React puts inside it. The `!` is a promise to TypeScript, not a runtime check. Deliberately change the ID in HTML and inspect the console, then fix it.

**Checkpoint.** `pnpm dev` shows the heading at `http://localhost:5177`. Edit the name and see it change. `pnpm build` should pass in a second terminal.

Compare [index.html](../index.html) and [main.tsx](../src/main.tsx). Ignore the providers until lessons 5–6. [Next: layout](02-layout.md).
