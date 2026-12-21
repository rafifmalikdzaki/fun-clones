import { createMemo, createSignal, For } from "solid-js";
import { SlidingTabs } from "../components/SlidingTabs";
import { useSearchParams } from "@solidjs/router";
import { filterTasks } from "../data/filters";
import { useStore } from "../data/store";
import { useUi } from "../data/ui";
import type { Task, TaskStatus } from "../data/types";

const columns: { id: TaskStatus; label: string }[] = [
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "In progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
];

export default function Tasks() {
  const store = useStore();
  const ui = useUi();
  const [params] = useSearchParams();
  const [view, setView] = createSignal("list");
  const [query, setQuery] = createSignal("");
  const tasks = createMemo(() => filterTasks(store.snapshot().tasks, query()));

  const complete = (task: Task) => {
    if (task.status === "done") return;
    void store.completeTask(task.id);
  };

  return (
    <div class="page">
      <header class="page-head row">
        <div>
          <h1>Manage Task</h1>
          <p>{store.openCount()} open tasks on Garnaco Project</p>
        </div>
        <button class="btn btn-dark t-press t-focus-ring" type="button" onClick={() => ui.setTaskOpen(true)}>
          New Task
        </button>
      </header>
      <div class="task-toolbar">
        <input
          class="t-focus-ring"
          placeholder="Filter tasks"
          value={query()}
          onInput={(event) => setQuery(event.currentTarget.value)}
        />
        <SlidingTabs
          value={view()}
          onChange={setView}
          items={[
            { value: "list", label: "List" },
            { value: "board", label: "Board" },
          ]}
        />
      </div>

      {view() === "list" ? (
        <div class="task-list">
          <For each={tasks()} fallback={<p class="muted">No tasks match this filter.</p>}>
            {(task) => (
              <div
                class={`t-row ${params.focus === task.id ? "is-focus" : ""}`}
                data-state={task.status === "done" ? "closed" : "open"}
              >
                <div class="t-row-clip">
                  <div class="t-row-inner task-row">
                    <button
                      class="t-check t-focus-ring"
                      type="button"
                      role="checkbox"
                      aria-checked={task.status === "done" ? "true" : "false"}
                      onClick={() => complete(task)}
                    >
                      <svg viewBox="0 0 10.1668 10.1668" width="12" height="12">
                        <path d="M1 5.52L3.92 9.17L9.17 1" fill="none" stroke="white" stroke-width="1.6" />
                      </svg>
                    </button>
                    <div>
                      <strong>{task.title}</strong>
                      <p>
                        {task.status.replace("_", " ")} · {task.due} · {task.priority}
                      </p>
                    </div>
                    <select
                      class="t-focus-ring"
                      value={task.status}
                      onChange={(event) =>
                        void store.setTaskStatus(task.id, event.currentTarget.value as TaskStatus)
                      }
                    >
                      <option value="todo">To do</option>
                      <option value="in_progress">In progress</option>
                      <option value="review">Review</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </For>
        </div>
      ) : (
        <div class="board">
          <For each={columns}>
            {(column) => (
              <section class="board-col">
                <h2>{column.label}</h2>
                <For each={tasks().filter((task) => task.status === column.id)}>
                  {(task) => (
                    <article class="board-card">
                      <strong>{task.title}</strong>
                      <p>
                        {task.due} · {task.priority}
                      </p>
                      {task.status !== "done" ? (
                        <button class="btn btn-ghost t-press t-focus-ring" type="button" onClick={() => complete(task)}>
                          Complete
                        </button>
                      ) : null}
                    </article>
                  )}
                </For>
              </section>
            )}
          </For>
        </div>
      )}
    </div>
  );
}
