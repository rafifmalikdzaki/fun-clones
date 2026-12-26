# 4. Share one editable draft

**Type it.** Import `useState` from React. Inside `Ask`, before `return`, declare:

```tsx
const [draft, edit] = useState("");
const [context, update] = useState({
  model: "claims-assist", source: "Legal docs", space: "Production"
});
```

Replace the placeholder with a form and make `pick` write to the same state:

```tsx
<form onSubmit={event => {
  event.preventDefault();
  if (draft.trim()) console.log(draft.trim(), context);
}}>
  <textarea aria-label="Question" value={draft} onChange={e => edit(e.target.value)} />
  <select aria-label="Environment" value={context.space}
    onChange={e => update({ ...context, space: e.target.value })}>
    <option>Production</option><option>Staging</option>
  </select>
  <button disabled={!draft.trim()}>Send</button>
</form>
<Suggestions pick={edit} />
```

Add model and knowledge base the same way. Extract the form into `Composer`, passing its values and functions as props. Display `context.space` in the header. Add a boolean for opening the sidebar and another for showing all templates.

**Hint.** Put state in the closest component that covers every reader and writer. The header needs the selected space but doesn't care whether templates are expanded. Use `type="button"` on non-submit controls inside a form.

**Checkpoint.** Choose Staging, select a suggestion and edit its last word. Send should log the edited text and Staging. Spaces alone should disable Send. Add Enter to submit while keeping Shift+Enter for newlines.

Compare [Ask](../src/features/ask/Ask.tsx), [Composer](../src/features/ask/Composer.tsx) and [composer styles](../src/features/ask/ask.css). [Next: Query](05-query.md).
