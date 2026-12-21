import { Dialog } from "@kobalte/core/dialog";
import { createSignal, Show } from "solid-js";
import { useStore } from "../data/store";
import type { TaskPriority, WorkstreamId } from "../data/types";

export function NewTaskDialog(props: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const store = useStore();
  const [title, setTitle] = createSignal("");
  const [priority, setPriority] = createSignal<TaskPriority>("medium");
  const [workstream, setWorkstream] = createSignal<WorkstreamId>("prototype");
  const [error, setError] = createSignal("");

  const submit = async () => {
    try {
      await store.createTask({
        title: title(),
        priority: priority(),
        workstream: workstream(),
      });
      setTitle("");
      setError("");
      props.onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create task");
    }
  };

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay class="dialog-overlay" />
        <Dialog.Content class="t-modal dialog-card is-open">
          <Dialog.Title>New Task</Dialog.Title>
          <Dialog.Description>Add work to Garnaco Project Sprint 12.</Dialog.Description>
          <label>
            Title
            <input
              class="t-focus-ring"
              value={title()}
              onInput={(event) => setTitle(event.currentTarget.value)}
              placeholder="Task name"
            />
          </label>
          <div class="dialog-row">
            <label>
              Workstream
              <select
                class="t-focus-ring"
                value={workstream()}
                onChange={(event) => setWorkstream(event.currentTarget.value as WorkstreamId)}
              >
                <option value="prototype">Prototype</option>
                <option value="wireframe">Wireframe</option>
                <option value="branding">Branding</option>
                <option value="uiux">UI/UX</option>
              </select>
            </label>
            <label>
              Priority
              <select
                class="t-focus-ring"
                value={priority()}
                onChange={(event) => setPriority(event.currentTarget.value as TaskPriority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
          <Show when={error()}>
            <p class="form-error">{error()}</p>
          </Show>
          <div class="dialog-actions">
            <Dialog.CloseButton class="btn btn-ghost t-press t-focus-ring">Cancel</Dialog.CloseButton>
            <button class="btn btn-dark t-press t-focus-ring" type="button" onClick={() => void submit()}>
              Create task
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
