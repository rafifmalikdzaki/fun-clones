# 5. Model the wait, not just the result

**Type it.** In `main.tsx`, import `QueryClient` and `QueryClientProvider` from `@tanstack/react-query`. Create `const client = new QueryClient()` outside any function and wrap `<Ask />` in `<QueryClientProvider client={client}>`. Create `src/data/chats.ts`:

```ts
export type Context = { model: string; source: string; space: string };
export function answer(text: string, context: Context) {
  const result = /latency/i.test(text) ? "Queue depth increased." : "Model healthy.";
  return `${context.space} · ${context.model} · ${context.source}\n${result}`;
}
export async function send({ draft, context }: { draft: string; context: Context }) {
  await new Promise(resolve => setTimeout(resolve, 600));
  return answer(draft.trim(), context);
}
```

Import `send` and TanStack's `useMutation` into the component owning the draft. Add `const message = useMutation({ mutationFn: send, onSuccess: () => edit("") })`. Replace the console call with `message.mutate({ draft, context })`. Render `message.data` in a paragraph. While `message.isPending`, show a waiting label and disable editing and submission, including Enter.

**Hint.** A mutation is an action you request, whereas a query reads data. Don't start a mutation during render. Keep `answer` independent of React and timers so you can test it without waiting.

**Checkpoint.** Send two different questions in sequence. See a pending state each time, then two different answers. Temporarily throw an error inside `send`; use `message.isError` to show a retry hint and check the draft survives. Remove the throw.

Compare [the provider](../src/main.tsx) and [data layer](../src/data/chats.ts). The reference returns a list instead of a string; implement that change next. [Next: history](06-history.md).
