import { describe, expect, it } from "vitest";
import { filterTasks, searchSnapshot } from "./filters";
import { createSeed } from "./seed";

describe("filterTasks", () => {
  const tasks = createSeed().tasks;

  it("returns all tasks when the query is empty", () => {
    expect(filterTasks(tasks, "")).toHaveLength(12);
  });

  it("matches titles case-insensitively", () => {
    const result = filterTasks(tasks, "brand");
    expect(result.map((task) => task.id)).toEqual(["t1", "t3", "t9", "t10"]);
  });

  it("filters by status", () => {
    expect(filterTasks(tasks, "", "todo").every((task) => task.status === "todo")).toBe(true);
  });
});

describe("searchSnapshot", () => {
  const snapshot = createSeed();

  it("finds tasks, milestones, and people", () => {
    expect(searchSnapshot(snapshot, "token").some((hit) => hit.kind === "milestone" || hit.kind === "task")).toBe(true);
    expect(searchSnapshot(snapshot, "tasya").some((hit) => hit.kind === "person")).toBe(true);
    expect(searchSnapshot(snapshot, "wireframe").some((hit) => hit.kind === "task" || hit.kind === "milestone")).toBe(true);
  });

  it("returns nothing for a blank query", () => {
    expect(searchSnapshot(snapshot, "   ")).toEqual([]);
  });
});
