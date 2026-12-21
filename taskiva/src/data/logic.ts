import type { Metrics, NewTaskInput, Snapshot, Task, TaskStatus } from "./types";
import { cloneSnapshot } from "./seed";

export function openTasks(snapshot: Snapshot): Task[] {
  return snapshot.tasks.filter((task) => task.status !== "done");
}

export function openTaskCount(snapshot: Snapshot): number {
  return openTasks(snapshot).length;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function refreshDerived(snapshot: Snapshot): void {
  const open = openTaskCount(snapshot);
  const done = snapshot.tasks.filter((task) => task.status === "done").length;
  snapshot.metrics.deliverablesAvg = Math.round(
    snapshot.deliverables.reduce((sum, item) => sum + item.progress, 0) /
      Math.max(snapshot.deliverables.length, 1),
  );
  snapshot.metrics.targetDone = Math.min(99, 78 + done);
  if (open === 0) {
    snapshot.metrics.dueSoon = 0;
  }
}

export function applyCreateTask(snapshot: Snapshot, input: NewTaskInput): Snapshot {
  const next = cloneSnapshot(snapshot);
  const title = input.title.trim();
  if (!title) {
    throw new Error("Task title is required");
  }
  const task: Task = {
    id: `t-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    title,
    status: "todo",
    assigneeId: input.assigneeId ?? "chris",
    workstream: input.workstream ?? "prototype",
    due: input.due ?? "Dec 16",
    priority: input.priority ?? "medium",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  next.tasks = [task, ...next.tasks];
  const metrics: Metrics = next.metrics;
  metrics.activeTasks += 1;
  metrics.deliverablesActive += 1;
  metrics.dueSoon += 1;
  refreshDerived(next);
  return next;
}

export function applyTaskStatus(snapshot: Snapshot, id: string, status: TaskStatus): Snapshot {
  const next = cloneSnapshot(snapshot);
  const task = next.tasks.find((item) => item.id === id);
  if (!task) {
    throw new Error(`Task ${id} was not found`);
  }
  const wasOpen = task.status !== "done";
  const willOpen = status !== "done";
  task.status = status;
  if (wasOpen && !willOpen) {
    next.metrics.activeTasks = Math.max(0, next.metrics.activeTasks - 1);
    next.metrics.deliverablesActive = Math.max(0, next.metrics.deliverablesActive - 1);
    next.metrics.dueSoon = Math.max(0, next.metrics.dueSoon - 1);
    next.metrics.sprintVelocity = round1(Math.min(99.9, next.metrics.sprintVelocity + 0.3));
    next.metrics.storyPointsDone = Math.min(
      next.metrics.storyPointsTotal,
      next.metrics.storyPointsDone + 1,
    );
    next.metrics.productivity += 1;
    bumpDeliverable(next, task.title);
  } else if (!wasOpen && willOpen) {
    next.metrics.activeTasks += 1;
    next.metrics.deliverablesActive += 1;
  }
  refreshDerived(next);
  return next;
}

export function applyCompleteTask(snapshot: Snapshot, id: string): Snapshot {
  return applyTaskStatus(snapshot, id, "done");
}

function bumpDeliverable(snapshot: Snapshot, title: string): void {
  const lower = title.toLowerCase();
  const match = snapshot.deliverables.find((item) => {
    if (lower.includes(item.lead.toLowerCase())) return true;
    if (item.id === "d1" && lower.includes("guideline")) return true;
    if (item.id === "d2" && lower.includes("checkout")) return true;
    if (item.id === "d3" && lower.includes("token")) return true;
    return false;
  });
  if (!match || match.progress >= 100) return;
  match.progress = Math.min(100, match.progress + 4);
  if (match.progress >= 100) {
    match.status = "Approved";
  }
}

export function applySettings(snapshot: Snapshot, patch: Partial<Snapshot["settings"]>): Snapshot {
  const next = cloneSnapshot(snapshot);
  next.settings = { ...next.settings, ...patch };
  return next;
}
