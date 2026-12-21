import { For } from "solid-js";
import { Avatar } from "../components/Avatar";
import { ProgressBar } from "../components/ProgressBar";
import { useStore } from "../data/store";
import type { TeamId } from "../data/types";

export default function Team(props: { team: TeamId; title: string }) {
  const store = useStore();
  const members = () => store.snapshot().members.filter((member) => member.team === props.team);
  const tasks = () =>
    store.snapshot().tasks.filter((task) => members().some((member) => member.id === task.assigneeId));

  return (
    <div class="page">
      <header class="page-head">
        <h1>{props.title}</h1>
        <p>
          {members().length} people · {tasks().filter((task) => task.status !== "done").length} assigned open tasks
        </p>
      </header>
      <div class="team-grid">
        <For each={members()}>
          {(member) => (
            <article class="card">
              <div class="team-row">
                <Avatar name={member.name} tone={member.tone} size={36} />
                <div>
                  <strong>{member.name}</strong>
                  <p>{member.role}</p>
                </div>
              </div>
              <ProgressBar value={member.load} color="#2563eb" track="#e5e7eb" />
              <small>{member.load}% load · {member.tasks} tasks</small>
            </article>
          )}
        </For>
      </div>
      <article class="card">
        <h2>Assigned work</h2>
        <For each={tasks()} fallback={<p class="muted">No assigned tasks.</p>}>
          {(task) => (
            <div class="task-row">
              <strong>{task.title}</strong>
              <span>
                {task.status.replace("_", " ")} · {task.due}
              </span>
            </div>
          )}
        </For>
      </article>
    </div>
  );
}
