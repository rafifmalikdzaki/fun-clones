# 7. Prove the behavior and open a native window

**Type it.** Create `src/data/chats.test.ts`:

```ts
import { expect, it } from "vitest";
import { answer } from "./chats";

it("identifies the environment used for a reply", () => {
  const context = { model: "mini", source: "docs", space: "Sandbox" };
  expect(answer("Latency?", context)).toContain("Sandbox");
});
```

Run `pnpm test`. Make the assertion fail deliberately, read the difference, and restore it. For storage tests add `// @vitest-environment jsdom` as the first line. Clear localStorage before each test. Call `send` twice with the same ID and check for one chat containing two turns. Compare [data tests](../src/data/chats.test.ts) and the [UI test](../src/app/router.test.tsx).

**Desktop task.** Install the [native prerequisites](https://v2.tauri.app/start/prerequisites/). Stop only your practice Vite process before running these from the practice folder:

```sh
pnpm tauri init
pnpm tauri dev
```

Use `Grove Practice` as the title, `../dist` as the frontend path, `http://localhost:5177` as the development URL, `pnpm dev` as the dev command and `pnpm build` as the build command. Give the practice copy a unique identifier such as `local.practice.grove` in `src-tauri/tauri.conf.json`. After testing, `pnpm tauri build` creates native bundles.

**Hint.** The URL points to a running server during development; `../dist` is relative to `src-tauri` during packaging. Compare [Tauri configuration](../src-tauri/tauri.conf.json) with [Vite](../vite.config.ts). Generated Rust boilerplate may differ from the [minimal entry point](../src-tauri/src/main.rs).

**Checkpoint.** Send a question in the desktop window, reopen the app and find the saved thread. It shouldn't appear in your regular browser.

## Independent challenge

Add a **Capacity forecast** template. First write a test expecting a forecast reply. Add a prompt and extend `answer` so the test passes. Check that picking it only fills the composer, editing still works, and the saved reply includes the chosen environment. Try without opening [Starters](../src/features/ask/Starters.tsx) until you're ready to compare.
