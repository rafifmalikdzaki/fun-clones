import { Dialog } from "@kobalte/core/dialog";
import { createSignal } from "solid-js";
import { useStore } from "../data/store";

export function InviteDialog(props: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const store = useStore();
  const [email, setEmail] = createSignal("");

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay class="dialog-overlay" />
        <Dialog.Content class="t-modal dialog-card is-open">
          <Dialog.Title>Invite</Dialog.Title>
          <Dialog.Description>Send a local invite to the Garnaco Project squad.</Dialog.Description>
          <label>
            Email
            <input
              class="t-focus-ring"
              type="email"
              value={email()}
              onInput={(event) => setEmail(event.currentTarget.value)}
              placeholder="teammate@garnaco.st"
            />
          </label>
          <div class="dialog-actions">
            <Dialog.CloseButton class="btn btn-ghost t-press t-focus-ring">Cancel</Dialog.CloseButton>
            <button
              class="btn btn-dark t-press t-focus-ring"
              type="button"
              onClick={() => {
                store.showToast(email() ? `Invite queued for ${email()}` : "Invite queued");
                setEmail("");
                props.onOpenChange(false);
              }}
            >
              Send invite
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
