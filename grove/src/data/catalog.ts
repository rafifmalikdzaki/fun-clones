import { seedCatalog } from "./seed";
import type { Catalog, Space } from "./types";

export const catalogKey = ["catalog"];
const storageKey = "grove.catalog.v1";

export function readCatalog(): Catalog {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    const seeded = seedCatalog();
    localStorage.setItem(storageKey, JSON.stringify(seeded));
    return seeded;
  }
  return JSON.parse(raw) as Catalog;
}

export function writeCatalog(catalog: Catalog) {
  localStorage.setItem(storageKey, JSON.stringify(catalog));
  return catalog;
}

export function updateCatalog(change: (catalog: Catalog) => Catalog) {
  return writeCatalog(change(readCatalog()));
}

export function counts(catalog: Catalog) {
  return {
    models: catalog.models.length,
    knowledgeBases: catalog.knowledgeBases.length,
    deployments: catalog.deployments.length,
  };
}

export function forSpace<T extends { space: Space }>(items: T[], space: Space) {
  return items.filter((item) => item.space === space);
}

export function gpuPercent(catalog: Catalog, space: Space) {
  const usage = catalog.usage.find((item) => item.space === space);
  if (!usage) return 0;
  return Math.round((usage.gpuHours / usage.gpuLimit) * 100);
}

function touch(
  catalog: Catalog,
  action: string,
  space = catalog.settings.currentSpace,
): Catalog {
  return {
    ...catalog,
    audit: [
      {
        id: crypto.randomUUID(),
        at: new Date().toISOString().slice(0, 16).replace("T", " "),
        actor: catalog.settings.displayName,
        action,
        space,
      },
      ...catalog.audit,
    ],
  };
}

export function setSpace(space: Space) {
  return updateCatalog((catalog) => ({
    ...catalog,
    settings: { ...catalog.settings, currentSpace: space },
  }));
}

export function saveSettings(displayName: string, role: string) {
  const name = displayName.trim();
  if (!name) throw new Error("Enter a display name.");
  return updateCatalog((catalog) =>
    touch(
      {
        ...catalog,
        settings: {
          ...catalog.settings,
          displayName: name,
          role: role.trim() || catalog.settings.role,
        },
        members: catalog.members.map((member, index) =>
          index === 0
            ? { ...member, name, role: role.trim() || member.role }
            : member,
        ),
      },
      `Updated profile to ${name}`,
    ),
  );
}

export function createModel(name: string) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error("Enter a model name.");
  return updateCatalog((catalog) =>
    touch(
      {
        ...catalog,
        models: [
          {
            id: crypto.randomUUID(),
            name: trimmed,
            space: catalog.settings.currentSpace,
            status: "training",
            latencyMs: 200,
            accuracy: 90,
            requests: 0,
          },
          ...catalog.models,
        ],
      },
      `Created model ${trimmed}`,
    ),
  );
}

export function setModelStatus(
  id: string,
  status: Catalog["models"][number]["status"],
) {
  return updateCatalog((catalog) => {
    const model = catalog.models.find((item) => item.id === id);
    if (!model) throw new Error("Model not found.");
    return touch(
      {
        ...catalog,
        models: catalog.models.map((item) =>
          item.id === id ? { ...item, status } : item,
        ),
      },
      `${status === "paused" ? "Paused" : "Resumed"} model ${model.name}`,
      model.space,
    );
  });
}

export function attachDocument(baseId: string, name: string, text: string) {
  if (!name.trim()) throw new Error("Choose a file first.");
  return updateCatalog((catalog) => {
    const base = catalog.knowledgeBases.find((item) => item.id === baseId);
    if (!base) throw new Error("Knowledge base not found.");
    return touch(
      {
        ...catalog,
        knowledgeBases: catalog.knowledgeBases.map((item) =>
          item.id === baseId
            ? {
                ...item,
                documents: [
                  {
                    id: crypto.randomUUID(),
                    name: name.trim(),
                    text: text.trim() || `${name.trim()} attached locally.`,
                    pii: /@|phone|email/i.test(text),
                  },
                  ...item.documents,
                ],
              }
            : item,
        ),
      },
      `Attached ${name.trim()} to ${base.name}`,
      base.space,
    );
  });
}

export function promoteDeployment(id: string) {
  return updateCatalog((catalog) => {
    const deployment = catalog.deployments.find((item) => item.id === id);
    if (!deployment) throw new Error("Deployment not found.");
    return touch(
      {
        ...catalog,
        deployments: catalog.deployments.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "live" as const,
                previousVersion: item.version,
                version: `v${Number(item.version.replace(/\D/g, "") || 0) + 1}`,
              }
            : item,
        ),
      },
      `Promoted ${deployment.name}`,
      deployment.space,
    );
  });
}

export function rollbackDeployment(id: string) {
  return updateCatalog((catalog) => {
    const deployment = catalog.deployments.find((item) => item.id === id);
    if (!deployment) throw new Error("Deployment not found.");
    const restored = deployment.previousVersion ?? deployment.version;
    return touch(
      {
        ...catalog,
        deployments: catalog.deployments.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "live" as const,
                version: restored,
                previousVersion: item.version,
              }
            : item,
        ),
      },
      `Rolled back ${deployment.name} to ${restored}`,
      deployment.space,
    );
  });
}

export function setAgentEnabled(id: string, enabled: boolean) {
  return updateCatalog((catalog) => {
    const agent = catalog.agents.find((item) => item.id === id);
    if (!agent) throw new Error("Agent not found.");
    return touch(
      {
        ...catalog,
        agents: catalog.agents.map((item) =>
          item.id === id ? { ...item, enabled } : item,
        ),
      },
      `${enabled ? "Enabled" : "Disabled"} agent ${agent.name}`,
      agent.space,
    );
  });
}

export function runAgent(id: string) {
  return updateCatalog((catalog) => {
    const agent = catalog.agents.find((item) => item.id === id);
    if (!agent) throw new Error("Agent not found.");
    if (!agent.enabled) throw new Error("Enable the agent before running it.");
    const lastRun = `${agent.name} finished a local pass on ${catalog.settings.currentSpace}.`;
    return touch(
      {
        ...catalog,
        agents: catalog.agents.map((item) =>
          item.id === id ? { ...item, lastRun } : item,
        ),
      },
      `Ran agent ${agent.name}`,
      agent.space,
    );
  });
}

export function runEvaluation(id: string) {
  return updateCatalog((catalog) => {
    const evaluation = catalog.evaluations.find((item) => item.id === id);
    if (!evaluation) throw new Error("Evaluation not found.");
    const score = Math.min(99, (evaluation.score ?? 88) + 3);
    return touch(
      {
        ...catalog,
        evaluations: catalog.evaluations.map((item) =>
          item.id === id
            ? { ...item, status: score >= 90 ? "passed" : "failed", score }
            : item,
        ),
      },
      `Ran evaluation ${evaluation.name}`,
      evaluation.space,
    );
  });
}

export function markNotificationRead(id: string) {
  return updateCatalog((catalog) => ({
    ...catalog,
    notifications: catalog.notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item,
    ),
  }));
}

export function saveSupport(subject: string, body: string) {
  if (!subject.trim() || !body.trim())
    throw new Error("Enter a subject and details.");
  return updateCatalog((catalog) =>
    touch(
      {
        ...catalog,
        support: [
          {
            id: crypto.randomUUID(),
            subject: subject.trim(),
            body: body.trim(),
            at: new Date().toISOString().slice(0, 16).replace("T", " "),
          },
          ...catalog.support,
        ],
      },
      `Saved support request ${subject.trim()}`,
    ),
  );
}

export function searchCatalog(catalog: Catalog, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits: { kind: string; id: string; title: string; href: string }[] = [];
  for (const model of catalog.models) {
    if (model.name.toLowerCase().includes(needle))
      hits.push({
        kind: "Model",
        id: model.id,
        title: model.name,
        href: `/models/${model.id}`,
      });
  }
  for (const base of catalog.knowledgeBases) {
    if (base.name.toLowerCase().includes(needle))
      hits.push({
        kind: "Knowledge base",
        id: base.id,
        title: base.name,
        href: `/knowledge/${base.id}`,
      });
  }
  for (const deployment of catalog.deployments) {
    if (deployment.name.toLowerCase().includes(needle))
      hits.push({
        kind: "Deployment",
        id: deployment.id,
        title: deployment.name,
        href: `/deployments/${deployment.id}`,
      });
  }
  for (const agent of catalog.agents) {
    if (agent.name.toLowerCase().includes(needle))
      hits.push({
        kind: "Agent",
        id: agent.id,
        title: agent.name,
        href: "/agents",
      });
  }
  return hits;
}
