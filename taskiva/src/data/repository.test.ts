import { describe, expect, it } from "vitest";
import { openTaskCount } from "./logic";
import { createMemoryRepository } from "./memory";
import { createSeed } from "./seed";

describe("memory repository", () => {
  it("seeds 12 open tasks and the screenshot metrics", async () => {
    const repo = createMemoryRepository();
    const snapshot = await repo.load();
    expect(openTaskCount(snapshot)).toBe(12);
    expect(snapshot.project.name).toBe("Garnaco Project");
    expect(snapshot.metrics.sprintVelocity).toBe(94.2);
    expect(snapshot.metrics.activeTasks).toBe(230);
    expect(snapshot.workstreams).toHaveLength(4);
  });

  it("creating a task increases the open count and active KPIs", async () => {
    const repo = createMemoryRepository(createSeed());
    const next = await repo.createTask({ title: "Prep launch checklist" });
    expect(openTaskCount(next)).toBe(13);
    expect(next.metrics.activeTasks).toBe(231);
    expect(next.tasks[0]?.title).toBe("Prep launch checklist");
  });

  it("completing a task drops the badge count and updates KPIs", async () => {
    const repo = createMemoryRepository(createSeed());
    const next = await repo.completeTask("t1");
    expect(openTaskCount(next)).toBe(11);
    expect(next.metrics.activeTasks).toBe(229);
    expect(next.metrics.sprintVelocity).toBe(94.5);
    expect(next.metrics.squadLoad).toBe(78);
    expect(next.tasks.find((task) => task.id === "t1")?.status).toBe("done");
  });

  it("rejects an empty title", async () => {
    const repo = createMemoryRepository();
    await expect(repo.createTask({ title: "   " })).rejects.toThrow("Task title is required");
  });
});
