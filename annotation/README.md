# Offline annotation generator

Convert Indonesian `rate` assignments to self-contained HTML files. Only the coordinator needs Node.js (22.18+). No server, runtime dependencies or network access are required for generation or review.

## Generate

From `annotation/`, pass a private output directory followed by one or more original assignments:

```sh
pnpm generate ~/private/round-2 ~/private/incoming/R1-rate.html ~/private/incoming/R2-rate.html
```

Alternatively run `node src/generate.ts` with the same arguments. Node may print an experimental warning for its built-in TypeScript stripper. The generator never executes input scripts. It reads one single-line declaration `const {alias, stage, rows} = <JSON>;` with stage `rate`, a reviewer alias (letters, digits, underscores or hyphens), and unique message IDs. Spans use non-overlapping, zero-based Unicode code point offsets with exclusive ends. Blind tagging and arbitrary HTML formats are not supported.

Each `<alias>-rate.html` contains its assignment. Use a new directory for each run: existing files are never overwritten. Keep inputs, generated files and answers outside Git, and distribute each file privately only to its assigned reviewer.

## Review

Open the generated file directly in a browser. Compare highlighted passages with the proposed labels and masked message. Answer all seven questions, then choose **Lanjut**. Missing choices are marked and the first receives focus.

- **Kembali** navigates without changing answers. **Urungkan** (Ctrl/⌘+Z) and **Ulangi** (Ctrl/⌘+Shift+Z) follow edits across messages. A new answer clears redo history.
- **Tinjau jawaban** shows the choices in question order. Expand a row for details or use **Ubah** to edit it.
- **Unduh jawaban** exports UTF-8 JSONL in assignment order, with the original IDs, reviewer, visible editing seconds, six booleans and a numeric naturalness rating. Review and download time are excluded. After editing, download again and send only the latest file. **Salin jawaban** is a fallback if the download fails.

Answers and undo history live in the open tab only. Reloading or closing loses them. There is no cloud sync, autosave or automatic submission.

## Development

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm build
pnpm test
```

`build` type-checks the TypeScript CLI, browser module and tests. Tests generate a synthetic assignment and exercise the offline workflow in Chromium. To use an installed Chrome instead, set `CHROME_PATH` to its executable path. Optionally set `FORMS` to a private directory containing generated `R1-rate.html` and `R2-rate.html` to exercise five-message batches with scripted test choices. No submitted answers are required or kept.
