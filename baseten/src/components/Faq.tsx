import { For, createSignal } from "solid-js";

export function Faq(props: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = createSignal<string | null>(props.items[0]?.q ?? null);

  return (
    <div class="faq">
      <For each={props.items}>
        {(item) => {
          const isOpen = () => open() === item.q;
          return (
            <div class="faq-item t-acc" data-open={isOpen() ? "true" : "false"}>
              <button type="button" class="t-focus-ring" onClick={() => setOpen(isOpen() ? null : item.q)}>
                <span>{item.q}</span>
                <span class="t-acc-chevron">
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 6 L8 11 L13 6" fill="none" stroke="currentColor" stroke-width="1.5" />
                  </svg>
                </span>
              </button>
              <div class="t-acc-panel">
                <div class="t-acc-panel-inner">
                  <p class="muted">{item.a}</p>
                </div>
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
}
