# 3. Turn repeated markup into components

**Type it.** Move the rail into `src/features/ask/Sidebar.tsx`. Export a function called `Sidebar` and replace the old `aside` with `<Sidebar />`. Repeat for `Welcome`, `Suggestions` and `Templates` in `Starters.tsx`. Use an array for the suggestions:

```tsx
const prompts = ["Explain latency spike", "Compare models"];
type Props = { pick: (text: string) => void };

export function Suggestions({ pick }: Props) {
  return <div className="suggestions">
    {prompts.map(text =>
      <button key={text} onClick={() => pick(text)}>{text}</button>
    )}
  </div>;
}
```

Render `<Suggestions pick={console.log} />` below the textarea. Add the remaining two labels and a Lucide icon per button. Give templates three separate fields: title, short description, and the longer question to send to `pick`. Draw the report chart by mapping six heights to SVG rectangles; use `y = baseline - height` because SVG coordinates grow downward.

**Hint.** `onClick={pick(text)}` calls the function during render. Pass a function instead. Use a stable unique key so React can track each sibling when the list changes.

**Checkpoint.** Click each button. The console should show one line per click, not on page load. Make one template title different from its prompt and confirm you receive the prompt.

Compare [Sidebar](../src/features/ask/Sidebar.tsx) and [Starters](../src/features/ask/Starters.tsx). [Next: state](04-state.md).
