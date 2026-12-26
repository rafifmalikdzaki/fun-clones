# 6. Give each conversation an address

**Type it.** Start with storage, then wire navigation. In `chats.ts` add:

```ts
type Turn = { prompt: string; reply: string; context: Context };
type Chat = { id: string; turns: Turn[] };
export const historyKey = ["chats"];
export function readChats(): Chat[] {
  return JSON.parse(localStorage.getItem("practice.chats") ?? "[]");
}
```

1. Add an optional `id` to `send`'s argument. After the wait, call `readChats()` and find the chat by ID. Append the new turn to its turns or start an empty list. Use `id ?? crypto.randomUUID()` for the updated chat's ID.
2. Build `[updated, ...chats.filter(chat => chat.id !== id)]`. Save its JSON with `localStorage.setItem("practice.chats", ...)`, then return the list. Do not write inside `answer`.
3. Read the list with `useQuery({ queryKey: historyKey, queryFn: readChats })`. Render each first prompt as a History button. Get the client from `useQueryClient()`; in `onSuccess(next)` call `client.setQueryData(historyKey, next)` and clear the draft. Render turns from the query, not `message.data`.
4. In `src/app/router.tsx`, use `createRootRoute` and two `createRoute` calls for `/` and `/chat/$id`. Both render a `Screen` component. Add the children to the root and pass the result and `history: createHashHistory()` to `createRouter`. In the provider replace `<Ask />` with `<RouterProvider router={router} />`. Import routing helpers from `@tanstack/react-router`.
5. In `Screen`, get `id` from `useParams({ strict: false })`, find the matching chat and render `<Ask key={id} ... />` with its data. Use `useNavigate()` to open `{ to: "/chat/$id", params: { id } }` after the first send and on history clicks. Pass the current ID on follow-ups. Navigate home for a new conversation.

**Hint.** A route identifies the selected chat; storage remembers all chats. A different React key resets the old draft. Treat a missing ID differently from an unknown ID.

**Checkpoint.** Send A and a follow-up, go Home, then send B. History should list B then A. Reopen A and reload: both turns should remain, without B. Check the URL contains no prompt text.

Compare [router](../src/app/router.tsx), [send](../src/data/chats.ts) and [Ask](../src/features/ask/Ask.tsx). [Next: tests and desktop](07-desktop.md).
