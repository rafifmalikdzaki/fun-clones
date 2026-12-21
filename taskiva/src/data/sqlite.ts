import Database from "@tauri-apps/plugin-sql";
import { applyCompleteTask, applyCreateTask, applySettings, applyTaskStatus } from "./logic";
import { createSeed } from "./seed";
import type {
  DataRepository,
  Deliverable,
  Member,
  Metrics,
  Milestone,
  NewTaskInput,
  Project,
  Settings,
  Snapshot,
  Task,
  TaskPriority,
  TaskStatus,
  TeamId,
  Workstream,
  WorkstreamId,
} from "./types";

type Row = Record<string, unknown>;

const DB_PATH = "sqlite:taskiva.db";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" ? value : Number(value ?? fallback);
}

function asStatus(value: unknown): TaskStatus {
  const status = asString(value, "todo");
  if (status === "todo" || status === "in_progress" || status === "review" || status === "done") {
    return status;
  }
  return "todo";
}

function asPriority(value: unknown): TaskPriority {
  const priority = asString(value, "medium");
  if (priority === "low" || priority === "medium" || priority === "high") return priority;
  return "medium";
}

function asWorkstream(value: unknown): WorkstreamId | null {
  const id = asString(value);
  if (id === "prototype" || id === "wireframe" || id === "branding" || id === "uiux") return id;
  return null;
}

function asTeam(value: unknown): TeamId {
  const team = asString(value, "product");
  if (team === "marketing" || team === "branding" || team === "product" || team === "engineering") {
    return team;
  }
  return "product";
}

function asTone(value: unknown): Deliverable["tone"] {
  const tone = asString(value, "blue");
  if (tone === "blue" || tone === "orange" || tone === "green") return tone;
  return "blue";
}

async function persist(db: Database, snapshot: Snapshot): Promise<void> {
  await db.execute("DELETE FROM projects");
  await db.execute("DELETE FROM tasks");
  await db.execute("DELETE FROM milestones");
  await db.execute("DELETE FROM deliverables");
  await db.execute("DELETE FROM members");
  await db.execute("DELETE FROM metrics");
  await db.execute("DELETE FROM settings");

  const p = snapshot.project;
  await db.execute(
    "INSERT INTO projects (id, name, subtitle, sprint, day, days, launch, privacy, synced) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)",
    [p.id, p.name, p.subtitle, p.sprint, p.day, p.days, p.launch, p.privacy, p.synced],
  );

  for (const task of snapshot.tasks) {
    await db.execute(
      "INSERT INTO tasks (id, title, status, assignee_id, workstream, due, priority, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)",
      [task.id, task.title, task.status, task.assigneeId, task.workstream, task.due, task.priority, task.createdAt],
    );
  }

  for (const item of snapshot.milestones) {
    await db.execute(
      "INSERT INTO milestones (id, title, day_label, date_num, time_range, place, tag) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [item.id, item.title, item.dayLabel, item.dateNum, item.timeRange, item.place, item.tag],
    );
  }

  for (const item of snapshot.deliverables) {
    await db.execute(
      "INSERT INTO deliverables (id, title, lead, due, status, progress, tone) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [item.id, item.title, item.lead, item.due, item.status, item.progress, item.tone],
    );
  }

  for (const member of snapshot.members) {
    await db.execute(
      "INSERT INTO members (id, name, role, team, tasks, load, tone) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [member.id, member.name, member.role, member.team, member.tasks, member.load, member.tone],
    );
  }

  await db.execute("INSERT INTO metrics (key, value) VALUES ($1, $2)", [
    "metrics",
    JSON.stringify(snapshot.metrics),
  ]);
  await db.execute("INSERT INTO metrics (key, value) VALUES ($1, $2)", [
    "workstreams",
    JSON.stringify(snapshot.workstreams),
  ]);
  await db.execute("INSERT INTO settings (key, value) VALUES ($1, $2)", [
    "settings",
    JSON.stringify(snapshot.settings),
  ]);
}

async function readSnapshot(db: Database): Promise<Snapshot | null> {
  const projects = await db.select<Row[]>("SELECT * FROM projects LIMIT 1");
  if (projects.length === 0) return null;
  const seed = createSeed();
  const row = projects[0];
  const project: Project = {
    id: asString(row.id, seed.project.id),
    name: asString(row.name, seed.project.name),
    subtitle: asString(row.subtitle, seed.project.subtitle),
    sprint: asNumber(row.sprint, seed.project.sprint),
    day: asNumber(row.day, seed.project.day),
    days: asNumber(row.days, seed.project.days),
    launch: asString(row.launch, seed.project.launch),
    privacy: asString(row.privacy, seed.project.privacy),
    synced: asString(row.synced, seed.project.synced),
  };

  const tasks = (await db.select<Row[]>("SELECT * FROM tasks")).map(
    (item): Task => ({
      id: asString(item.id),
      title: asString(item.title),
      status: asStatus(item.status),
      assigneeId: item.assignee_id == null ? null : asString(item.assignee_id),
      workstream: asWorkstream(item.workstream),
      due: item.due == null ? null : asString(item.due),
      priority: asPriority(item.priority),
      createdAt: asString(item.created_at),
    }),
  );

  const milestones = (await db.select<Row[]>("SELECT * FROM milestones")).map(
    (item): Milestone => ({
      id: asString(item.id),
      title: asString(item.title),
      dayLabel: asString(item.day_label),
      dateNum: asString(item.date_num),
      timeRange: asString(item.time_range),
      place: asString(item.place),
      tag: asString(item.tag),
    }),
  );

  const deliverables = (await db.select<Row[]>("SELECT * FROM deliverables")).map(
    (item): Deliverable => ({
      id: asString(item.id),
      title: asString(item.title),
      lead: asString(item.lead),
      due: asString(item.due),
      status: asString(item.status),
      progress: asNumber(item.progress),
      tone: asTone(item.tone),
    }),
  );

  const members = (await db.select<Row[]>("SELECT * FROM members")).map(
    (item): Member => ({
      id: asString(item.id),
      name: asString(item.name),
      role: asString(item.role),
      team: asTeam(item.team),
      tasks: asNumber(item.tasks),
      load: asNumber(item.load),
      tone: asString(item.tone, "#64748b"),
    }),
  );

  const metricRows = await db.select<Row[]>("SELECT key, value FROM metrics");
  const metricMap = new Map(metricRows.map((item) => [asString(item.key), asString(item.value)]));
  const metrics = metricMap.has("metrics")
    ? (JSON.parse(metricMap.get("metrics") ?? "{}") as Metrics)
    : seed.metrics;
  const workstreams = metricMap.has("workstreams")
    ? (JSON.parse(metricMap.get("workstreams") ?? "[]") as Workstream[])
    : seed.workstreams;

  const settingRows = await db.select<Row[]>("SELECT value FROM settings WHERE key = $1", ["settings"]);
  const settings = settingRows[0]
    ? (JSON.parse(asString(settingRows[0].value, "{}")) as Settings)
    : seed.settings;

  return { project, tasks, milestones, deliverables, members, workstreams, metrics, settings };
}

export async function createSqliteRepository(): Promise<DataRepository> {
  const db = await Database.load(DB_PATH);
  let snapshot = await readSnapshot(db);
  if (!snapshot) {
    snapshot = createSeed();
    await persist(db, snapshot);
  }

  const save = async (next: Snapshot) => {
    snapshot = next;
    await persist(db, next);
    return next;
  };

  return {
    async load() {
      const latest = await readSnapshot(db);
      snapshot = latest ?? snapshot;
      return snapshot ?? createSeed();
    },
    async createTask(input: NewTaskInput) {
      const current = (await readSnapshot(db)) ?? snapshot ?? createSeed();
      return save(applyCreateTask(current, input));
    },
    async completeTask(id: string) {
      const current = (await readSnapshot(db)) ?? snapshot ?? createSeed();
      return save(applyCompleteTask(current, id));
    },
    async setTaskStatus(id: string, status: TaskStatus) {
      const current = (await readSnapshot(db)) ?? snapshot ?? createSeed();
      return save(applyTaskStatus(current, id, status));
    },
    async saveSettings(patch) {
      const current = (await readSnapshot(db)) ?? snapshot ?? createSeed();
      return save(applySettings(current, patch));
    },
  };
}
