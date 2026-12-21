import { createEffect, createSignal } from "solid-js";

export function PopNumber(props: { value: string | number; class?: string }) {
  const text = () => String(props.value);
  const [animating, setAnimating] = createSignal(false);
  let previous: string | undefined;

  createEffect(text, (next) => {
    if (previous === undefined) {
      previous = next;
      return;
    }
    if (next === previous) return;
    previous = next;
    setAnimating(false);
    requestAnimationFrame(() => setAnimating(true));
  });

  return (
    <span
      class={`t-digit-group ${animating() ? "is-animating" : ""} ${props.class ?? ""}`}
      aria-label={text()}
    >
      {text()
        .split("")
        .map((char, index, all) => (
          <span
            class="t-digit"
            data-stagger={index >= all.length - 2 ? String(Math.max(1, index - (all.length - 3))) : undefined}
          >
            {char}
          </span>
        ))}
    </span>
  );
}
