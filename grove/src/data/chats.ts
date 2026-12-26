export type Context = { model: string; source: string; space: string };
export type Turn = { prompt: string; reply: string; context: Context };
export type Chat = { id: string; turns: Turn[] };
export const historyKey = ["chats"];
const storageKey = "grove.chats.v1";

export function readChats(): Chat[] {
  return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function answer(prompt: string, { model, source, space }: Context) {
  let summary =
    "The model is healthy with 99.9% availability. Try asking about latency, cost, or access.";
  if (/latency/i.test(prompt))
    summary =
      "A burst of requests at 14:00 raised p95 latency from 180 to 420 ms. Check queue depth before increasing replicas.";
  else if (/compare/i.test(prompt))
    summary =
      "The selected model averaged 180 ms versus the baseline’s 230 ms, with the same 94% accuracy.";
  else if (/audit|access/i.test(prompt))
    summary =
      "Three access grants and one key rotation were recorded. No denied requests appeared in the last 24 hours.";
  else if (/PII|personal/i.test(prompt))
    summary =
      "Two sample documents contain email addresses: intake.pdf and contacts.csv. Review both before sharing.";
  else if (/weekly|cost/i.test(prompt))
    summary =
      "This week: 12,480 requests, $38 in GPU usage, and one resolved incident.";
  else if (/deploy|incident/i.test(prompt))
    summary =
      "The last deployment failed its health check after a memory limit change. Restore the previous limit, then run a canary.";
  return `${space} · ${model} · ${source}\n${summary}`;
}

export async function send({
  id,
  draft,
  context,
}: {
  id?: string;
  draft: string;
  context: Context;
}) {
  const prompt = draft.trim();
  if (!prompt) throw new Error("Enter a question first.");
  await new Promise((resolve) => setTimeout(resolve, 600));
  const chats = readChats();
  const previous = chats.find((chat) => chat.id === id);
  const turn = { prompt, context, reply: answer(prompt, context) };
  const updated = {
    id: id ?? crypto.randomUUID(),
    turns: [...(previous?.turns ?? []), turn],
  };
  const next = [updated, ...chats.filter((chat) => chat.id !== id)];
  localStorage.setItem(storageKey, JSON.stringify(next));
  return next;
}
