import type { Catalog, Space } from "./types";

const spaces: Space[] = [
  "Production",
  "Private cloud · AWS",
  "Staging",
  "Sandbox",
];

function id(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

export function seedCatalog(): Catalog {
  const modelRows: [string, Space, ModelStatus, number, number, number][] = [
    ["claims-assist", "Production", "live", 180, 94, 8420],
    ["claims-lite", "Production", "live", 120, 91, 6100],
    ["grove-pro", "Production", "live", 240, 96, 3900],
    ["policy-rank", "Production", "paused", 160, 89, 1200],
    ["intake-ocr", "Production", "live", 310, 92, 2100],
    ["aws-claims", "Private cloud · AWS", "live", 190, 93, 2800],
    ["aws-lite", "Private cloud · AWS", "training", 150, 90, 400],
    ["claims-assist-stg", "Staging", "live", 210, 93, 980],
    ["claims-lite-stg", "Staging", "live", 140, 90, 740],
    ["grove-pro-stg", "Staging", "paused", 250, 95, 220],
    ["claims-lite-sbx", "Sandbox", "live", 130, 88, 310],
    ["grove-mini", "Sandbox", "live", 95, 86, 180],
  ];

  const models = modelRows.map(
    ([name, space, status, latencyMs, accuracy, requests], index) => ({
      id: id("model", index + 1),
      name,
      space,
      status,
      latencyMs,
      accuracy,
      requests,
    }),
  );

  const knowledgeBases = [
    kb(1, "Legal docs", "Production", [
      ["intake.pdf", "Claim intake includes claimant email addresses.", true],
      ["retention.md", "Retain closed claims for seven years.", false],
    ]),
    kb(2, "Policy library", "Production", [
      [
        "auto-policy.md",
        "Collision coverage applies after the deductible.",
        false,
      ],
    ]),
    kb(3, "AWS policies", "Private cloud · AWS", [
      ["iam.md", "Rotate access keys every 90 days.", false],
    ]),
    kb(4, "Support tickets", "Staging", [
      ["contacts.csv", "Support export contains personal phone numbers.", true],
    ]),
    kb(5, "Sample claims", "Sandbox", [
      ["sample.txt", "Sandbox claim 1042 was approved after review.", false],
    ]),
    kb(6, "Playground docs", "Sandbox", [
      ["readme.md", "Use this library for local prompt tests.", false],
    ]),
  ];

  const deployments = [
    dep(
      1,
      "claims-assist prod",
      "claims-assist",
      "Production",
      "live",
      "v18",
      "v17",
    ),
    dep(2, "claims-lite prod", "claims-lite", "Production", "live", "v9", "v8"),
    dep(3, "grove-pro prod", "grove-pro", "Production", "failed", "v4", "v3"),
    dep(
      4,
      "intake-ocr prod",
      "intake-ocr",
      "Production",
      "rolling",
      "v6",
      "v5",
    ),
    dep(
      5,
      "aws-claims",
      "aws-claims",
      "Private cloud · AWS",
      "live",
      "v3",
      "v2",
    ),
    dep(
      6,
      "claims-assist stg",
      "claims-assist-stg",
      "Staging",
      "live",
      "v12",
      "v11",
    ),
    dep(
      7,
      "claims-lite stg",
      "claims-lite-stg",
      "Staging",
      "paused",
      "v7",
      "v6",
    ),
    dep(8, "grove-mini sbx", "grove-mini", "Sandbox", "live", "v2", "v1"),
  ];

  return {
    models,
    knowledgeBases,
    deployments,
    agents: [
      {
        id: "agent-1",
        name: "Claims triage",
        space: "Production",
        enabled: true,
      },
      {
        id: "agent-2",
        name: "Policy summarizer",
        space: "Production",
        enabled: true,
      },
      {
        id: "agent-3",
        name: "Staging reviewer",
        space: "Staging",
        enabled: false,
      },
    ],
    evaluations: [
      {
        id: "eval-1",
        name: "Claims accuracy",
        model: "claims-assist",
        space: "Production",
        status: "passed",
        score: 94,
      },
      {
        id: "eval-2",
        name: "Latency budget",
        model: "claims-lite",
        space: "Production",
        status: "ready",
      },
      {
        id: "eval-3",
        name: "Sandbox smoke",
        model: "grove-mini",
        space: "Sandbox",
        status: "failed",
        score: 71,
      },
    ],
    members: [
      { id: "mem-1", name: "Jiro", role: "Platform admin" },
      { id: "mem-2", name: "Amina Cole", role: "Operator" },
      { id: "mem-3", name: "Luis Ortega", role: "Auditor" },
    ],
    keys: [
      {
        id: "key-1",
        name: "prod-ingest",
        last4: "9f2a",
        created: "2026-11-02",
      },
      { id: "key-2", name: "stg-ci", last4: "11bc", created: "2026-12-10" },
    ],
    audit: [
      {
        id: "aud-1",
        at: "2026-12-25 09:14",
        actor: "Jiro",
        action: "Rotated key prod-ingest",
        space: "Production",
      },
      {
        id: "aud-2",
        at: "2026-12-24 16:02",
        actor: "Amina Cole",
        action: "Granted operator access",
        space: "Production",
      },
      {
        id: "aud-3",
        at: "2026-12-23 11:40",
        actor: "Luis Ortega",
        action: "Reviewed denied requests",
        space: "Staging",
      },
    ],
    usage: spaces.map((space, index) => ({
      space,
      requests: [12480, 3200, 1720, 490][index],
      cost: [38, 14, 6, 2][index],
      gpuHours: [25, 8, 4, 1][index],
      gpuLimit: 100,
    })),
    notifications: [
      {
        id: "note-1",
        title: "grove-pro deployment failed",
        body: "Health check failed after a memory limit change.",
        read: false,
        at: "2026-12-25 18:22",
      },
      {
        id: "note-2",
        title: "GPU hours at 25%",
        body: "Production used a quarter of the December allotment.",
        read: false,
        at: "2026-12-25 08:00",
      },
      {
        id: "note-3",
        title: "Key rotation complete",
        body: "prod-ingest was rotated successfully.",
        read: true,
        at: "2026-12-24 09:14",
      },
    ],
    support: [],
    articles: [
      {
        id: "doc-1",
        title: "Ask Grove",
        body: "Pick a model, knowledge base, and space, then send a question. Replies stay on this device.",
      },
      {
        id: "doc-2",
        title: "Spaces",
        body: "Production, Private cloud · AWS, Staging, and Sandbox keep catalog items separate.",
      },
      {
        id: "doc-3",
        title: "Local data",
        body: "Catalog changes and chats are stored in this browser or desktop webview. Clearing site data resets the seed.",
      },
    ],
    settings: {
      displayName: "Jiro",
      role: "Platform admin",
      currentSpace: "Production",
    },
  };
}

type ModelStatus = "live" | "paused" | "training";

function kb(
  n: number,
  name: string,
  space: Space,
  docs: [string, string, boolean][],
) {
  return {
    id: id("kb", n),
    name,
    space,
    documents: docs.map(([docName, text, pii], index) => ({
      id: `${id("kb", n)}-doc-${index + 1}`,
      name: docName,
      text,
      pii,
    })),
  };
}

function dep(
  n: number,
  name: string,
  model: string,
  space: Space,
  status: "live" | "failed" | "rolling" | "paused",
  version: string,
  previousVersion: string,
) {
  return {
    id: id("dep", n),
    name,
    model,
    space,
    status,
    version,
    previousVersion,
  };
}
