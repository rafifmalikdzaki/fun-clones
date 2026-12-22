export type ResourceItem = {
  kind: "guide" | "webinar" | "event" | "changelog";
  title: string;
  meta: string;
};

export const resources: ResourceItem[] = [
  { kind: "guide", title: "Guide to Evaluating Open Models for Coding Agents", meta: "Alex Ker, Chloe Florit, Rachel Rapp" },
  { kind: "guide", title: "When to use RL vs. SFT IRL", meta: "Charles O'Neill, Alex Ker, Brian Li" },
  { kind: "guide", title: "Why Reinforcement Learning Matters (Pt. 1)", meta: "Alex Ker, Raymond Cano, Charles O'Neill" },
  { kind: "guide", title: "High-performance embedding model inference", meta: "Philip Kiely" },
  { kind: "guide", title: "The complete DeepSeek model guide", meta: "Rachel Rapp" },
  { kind: "guide", title: "The Baseten Inference Stack", meta: "Guide" },
  { kind: "guide", title: "Where to run your inference workloads", meta: "Guide" },
  { kind: "webinar", title: "How to Evaluate Open Models for Your Coding Agents", meta: "Oct 28" },
  { kind: "webinar", title: "Executive Briefing and Q&A on GLM-5.3", meta: "Sep 2" },
  { kind: "webinar", title: "Executive Briefing and Q&A on Kimi K3", meta: "Jul 28" },
  { kind: "webinar", title: "Building on embedding models with Superhuman and Baseten", meta: "Sep 4" },
  { kind: "webinar", title: "How to run DeepSeek-R1 in production", meta: "Jan 30" },
  { kind: "event", title: "Basketball Clinic + Happy Hour @ Chase Center", meta: "Jan 14" },
  { kind: "event", title: "AI Leaders Dinner @ Indigo", meta: "Jan 21 · Indigo, SF" },
  { kind: "event", title: "Avengers: Doomsday — Early Screening", meta: "Dec 17" },
  { kind: "event", title: "Dune: Part Three — Early Screening", meta: "Dec 16" },
  { kind: "event", title: "AI Leaders Dinner at Wolfsbane", meta: "Dec 10" },
  { kind: "event", title: "Meet Baseten at AWS re:Invent", meta: "Nov 29" },
  { kind: "changelog", title: "Inkling 2 Mini on serverless Loops", meta: "Changelog" },
  { kind: "changelog", title: "API keys for service accounts", meta: "Changelog" },
  { kind: "changelog", title: "DeepSeek V4.1 Flash 1214 Fast is available on Model APIs", meta: "Changelog" },
  { kind: "changelog", title: "Automatic revocation of exposed personal API keys", meta: "Changelog" },
  { kind: "changelog", title: "Dedicated Inference price change: B300, GB300, RTX-PRO-6000", meta: "Changelog" },
  { kind: "changelog", title: "Workload identity federation", meta: "Changelog" },
  { kind: "changelog", title: "Drives are available in private preview", meta: "Changelog" },
];

export function resourcesByKind(kind: ResourceItem["kind"] | "all"): ResourceItem[] {
  if (kind === "all") return resources;
  return resources.filter((item) => item.kind === kind);
}
