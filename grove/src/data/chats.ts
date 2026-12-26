import { readCatalog } from "./catalog";
import type { Catalog, Space } from "./types";

export type Context = { model: string; source: string; space: string };
export type Turn = {
  prompt: string;
  reply: string;
  context: Context;
  attachment?: string;
};
export type Chat = { id: string; turns: Turn[] };
export const historyKey = ["chats"];
const storageKey = "grove.chats.v1";

export function readChats(): Chat[] {
  return JSON.parse(localStorage.getItem(storageKey) ?? "[]") as Chat[];
}

export function answer(
  prompt: string,
  { model, source, space }: Context,
  catalog: Catalog = readCatalog(),
) {
  const scoped = catalog.models.filter((item) => item.space === space);
  const selected =
    scoped.find((item) => item.name === model) ??
    scoped[0] ??
    catalog.models[0];
  const failed = catalog.deployments.find(
    (item) => item.space === space && item.status === "failed",
  );
  const pii = catalog.knowledgeBases
    .filter((item) => item.space === space || item.name === source)
    .flatMap((item) =>
      item.documents.filter((doc) => doc.pii).map((doc) => doc.name),
    );
  const grants = catalog.audit.filter((item) => item.space === space).length;
  const usage = catalog.usage.find((item) => item.space === space);
  const baseline = scoped.find((item) => item.name !== selected?.name);

  let summary = `${selected?.name ?? model} is ${selected?.status ?? "unknown"} with ${selected?.accuracy ?? 0}% accuracy. Try asking about latency, cost, or access.`;
  if (/latency/i.test(prompt))
    summary = `p95 latency for ${selected?.name ?? model} is ${selected?.latencyMs ?? 180} ms. Check queue depth before increasing replicas.`;
  else if (/compare/i.test(prompt))
    summary = `${selected?.name ?? model} averaged ${selected?.latencyMs ?? 180} ms versus ${baseline?.name ?? "the baseline"} at ${baseline?.latencyMs ?? 230} ms. Accuracy is ${selected?.accuracy ?? 94}% vs ${baseline?.accuracy ?? 94}%.`;
  else if (/audit|access/i.test(prompt))
    summary = `${grants} audit events are recorded for ${space}. Latest: ${catalog.audit[0]?.action ?? "none"}.`;
  else if (/PII|personal/i.test(prompt))
    summary = pii.length
      ? `Documents with personal data: ${pii.join(", ")}. Review them before sharing.`
      : `No PII documents are flagged in ${source} for ${space}.`;
  else if (/weekly|cost/i.test(prompt))
    summary = `This week on ${space}: ${usage?.requests ?? 0} requests, $${usage?.cost ?? 0} in GPU usage, and ${failed ? "one failed deployment" : "no failed deployments"}.`;
  else if (/deploy|incident/i.test(prompt))
    summary = failed
      ? `${failed.name} failed on ${failed.version}. Roll back to ${failed.previousVersion ?? "the previous version"}, then run a canary.`
      : `No failed deployments are recorded for ${space}.`;
  return `${space} · ${model} · ${source}\n${summary}`;
}

export async function send({
  id,
  draft,
  context,
  attachment,
}: {
  id?: string;
  draft: string;
  context: Context;
  attachment?: string;
}) {
  const prompt = draft.trim();
  if (!prompt) throw new Error("Enter a question first.");
  await new Promise((resolve) => setTimeout(resolve, 600));
  const chats = readChats();
  const previous = chats.find((chat) => chat.id === id);
  const reply = answer(prompt, context);
  const turn: Turn = {
    prompt: attachment ? `${prompt}\nAttached: ${attachment}` : prompt,
    context,
    reply,
    attachment,
  };
  const updated = {
    id: id ?? crypto.randomUUID(),
    turns: [...(previous?.turns ?? []), turn],
  };
  const next = [updated, ...chats.filter((chat) => chat.id !== id)];
  localStorage.setItem(storageKey, JSON.stringify(next));
  return next;
}

export function defaultContext(space?: Space): Context {
  const catalog = readCatalog();
  const current = space ?? catalog.settings.currentSpace;
  const model =
    catalog.models.find((item) => item.space === current)?.name ??
    catalog.models[0].name;
  const source =
    catalog.knowledgeBases.find((item) => item.space === current)?.name ??
    catalog.knowledgeBases[0].name;
  return { model, source, space: current };
}
