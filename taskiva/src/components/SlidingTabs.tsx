import { Tabs } from "@kobalte/core/tabs";
import { createEffect, For } from "solid-js";

export function SlidingTabs(props: {
  value: string;
  onChange: (value: string) => void;
  items: { value: string; label: string }[];
}) {
  let list: HTMLDivElement | undefined;

  const syncPill = () => {
    const pill = list?.querySelector<HTMLElement>(".t-tabs-pill");
    const active = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!pill || !active) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
  };

  createEffect(
    () => props.value,
    () => {
      queueMicrotask(syncPill);
    },
  );

  return (
    <div ref={(el) => (list = el)}>
      <Tabs value={props.value} onChange={props.onChange}>
        <Tabs.List class="t-tabs">
          <For each={props.items}>
            {(item) => (
              <Tabs.Trigger class="t-tab t-focus-ring" value={item.value}>
                {item.label}
              </Tabs.Trigger>
            )}
          </For>
          <Tabs.Indicator class="t-tabs-pill" />
        </Tabs.List>
      </Tabs>
    </div>
  );
}
