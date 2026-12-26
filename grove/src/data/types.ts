export const spaces = [
  "Production",
  "Private cloud · AWS",
  "Staging",
  "Sandbox",
] as const;

export type Space = (typeof spaces)[number];

export type Model = {
  id: string;
  name: string;
  space: Space;
  status: "live" | "paused" | "training";
  latencyMs: number;
  accuracy: number;
  requests: number;
};

export type KnowledgeDoc = {
  id: string;
  name: string;
  text: string;
  pii: boolean;
};

export type KnowledgeBase = {
  id: string;
  name: string;
  space: Space;
  documents: KnowledgeDoc[];
};

export type Deployment = {
  id: string;
  name: string;
  model: string;
  space: Space;
  status: "live" | "failed" | "rolling" | "paused";
  version: string;
  previousVersion?: string;
};

export type Agent = {
  id: string;
  name: string;
  space: Space;
  enabled: boolean;
  lastRun?: string;
};

export type Evaluation = {
  id: string;
  name: string;
  model: string;
  space: Space;
  status: "ready" | "passed" | "failed";
  score?: number;
};

export type Member = { id: string; name: string; role: string };
export type ApiKey = {
  id: string;
  name: string;
  last4: string;
  created: string;
};
export type AuditEvent = {
  id: string;
  at: string;
  actor: string;
  action: string;
  space: Space;
};
export type Usage = {
  space: Space;
  requests: number;
  cost: number;
  gpuHours: number;
  gpuLimit: number;
};
export type Notification = {
  id: string;
  title: string;
  body: string;
  read: boolean;
  at: string;
};
export type SupportRequest = {
  id: string;
  subject: string;
  body: string;
  at: string;
};
export type Article = { id: string; title: string; body: string };
export type Settings = {
  displayName: string;
  role: string;
  currentSpace: Space;
};

export type Catalog = {
  models: Model[];
  knowledgeBases: KnowledgeBase[];
  deployments: Deployment[];
  agents: Agent[];
  evaluations: Evaluation[];
  members: Member[];
  keys: ApiKey[];
  audit: AuditEvent[];
  usage: Usage[];
  notifications: Notification[];
  support: SupportRequest[];
  articles: Article[];
  settings: Settings;
};
