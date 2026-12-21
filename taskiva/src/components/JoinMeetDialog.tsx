import { Dialog } from "@kobalte/core/dialog";
import { createSignal } from "solid-js";
import { useStore } from "../data/store";

export function JoinMeetDialog(props: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const store = useStore();
  const [state, setState] = createSignal<"idle" | "loading" | "done">("idle");

  const join = () => {
    if (state() !== "idle") return;
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      store.showToast("Joined Garnaco Sprint Review locally");
      window.setTimeout(() => {
        props.onOpenChange(false);
        setState("idle");
      }, 700);
    }, 900);
  };

  return (
    <Dialog
      open={props.open}
      onOpenChange={(open) => {
        props.onOpenChange(open);
        if (!open) setState("idle");
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay class="dialog-overlay" />
        <Dialog.Content class="t-modal dialog-card is-open">
          <Dialog.Title>Join Meet</Dialog.Title>
          <Dialog.Description>
            Sprint 12 · Executive & Design Alignment · Friday, 11 Dec · Room 4B / Meet
          </Dialog.Description>
          <p class="muted">3.00 – 4.30 PM · 6 confirmed attendants</p>
          <div class="dialog-actions">
            <Dialog.CloseButton class="btn btn-ghost t-press t-focus-ring">Cancel</Dialog.CloseButton>
            <button
              class="btn btn-blue t-press t-loading-btn t-focus-ring"
              type="button"
              data-state={state()}
              aria-busy={state() === "loading" ? "true" : "false"}
              onClick={join}
            >
              <span class="t-loading-btn-label">Join Meet</span>
              <span class="t-loading-btn-icon t-loading-btn-spin">↻</span>
              <span class="t-loading-btn-icon t-loading-btn-done">✓</span>
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
