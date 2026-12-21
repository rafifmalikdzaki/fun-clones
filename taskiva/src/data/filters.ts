import type { SearchHit, Snapshot, Task, TaskStatus } from "./types";

export function filterTasks(
  tasks: Task[],
  query: string,
  status: TaskStatus | "all" = "all",
): Task[] {
  const needle = query.trim().toLowerCase();
  return tasks.filter((task) => {
    if (status !== "all" && task.status !== status) return false;
    if (!needle) return true;
    return (
      task.title.toLowerCase().includes(needle) ||
      (task.due ?? "").toLowerCase().includes(needle) ||
      (task.workstream ?? "").toLowerCase().includes(needle)
    );
  });
}

export function searchSnapshot(snapshot: Snapshot, query: string): SearchHit[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits: SearchHit[] = [];

  for (const task of snapshot.tasks) {
    if (task.title.toLowerCase().includes(needle)) {
      hits.push({
        id: task.id,
        kind: "task",
        title: task.title,
        subtitle: `${task.status.replace("_", " ")} · ${task.due ?? "No due date"}`,
        href: `/tasks?focus=${task.id}`,
      });
    }
  }

  for (const milestone of snapshot.milestones) {
    if (
      milestone.title.toLowerCase().includes(needle) ||
      milestone.place.toLowerCase().includes(needle)
    ) {
      hits.push({
        id: milestone.id,
        kind: "milestone",
        title: milestone.title,
        subtitle: `${milestone.dayLabel} ${milestone.dateNum} · ${milestone.timeRange}`,
        href: "/",
      });
    }
  }

  for (const member of snapshot.members) {
    if (
      member.name.toLowerCase().includes(needle) ||
      member.role.toLowerCase().includes(needle)
    ) {
      const href =
        member.team === "marketing"
          ? "/teams/marketing"
          : member.team === "branding"
            ? "/teams/branding"
            : "/";
      hits.push({
        id: member.id,
        kind: "person",
        title: member.name,
        subtitle: member.role,
        href,
      });
    }
  }

  return hits.slice(0, 8);
}
