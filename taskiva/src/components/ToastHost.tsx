import { Show } from "solid-js";
import { useStore } from "../data/store";

export function ToastHost() {
  const store = useStore();
  return (
    <div class="toast-host">
      <Show when={store.toast()}>
        {(toast) => (
          <div class={`t-toast toast ${store.toast() ? "is-open" : ""}`} role="status">
            {toast().message}
          </div>
        )}
      </Show>
    </div>
  );
}
