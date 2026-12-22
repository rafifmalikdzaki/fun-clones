import { Show, type ParentProps } from "solid-js";
import { A } from "./Link";

type ButtonProps = ParentProps<{
  href?: string;
  variant?: "black" | "white" | "ghost";
  type?: "button" | "submit";
  block?: boolean;
  chevron?: boolean;
  onClick?: (event: MouseEvent) => void;
}>;

function Chevron() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true">
      <path d="M5 3 L9 7 L5 11" fill="none" stroke="currentColor" stroke-width="1.4" />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const cls = () =>
    `btn t-press t-focus-ring ${props.variant === "white" ? "btn-white" : props.variant === "ghost" ? "btn-ghost" : "btn-black"} ${props.block ? "btn-block" : ""} ${props.chevron === false ? "btn-plain" : ""}`;

  const showChevron = () => props.chevron !== false && props.variant !== "ghost";

  const inner = () => (
    <>
      <span class="btn-label">{props.children}</span>
      <Show when={showChevron()}>
        <span class="btn-arrow">
          <Chevron />
        </span>
      </Show>
    </>
  );

  return (
    <Show
      when={props.href}
      fallback={
        <button type={props.type ?? "button"} class={cls()} onClick={props.onClick}>
          {inner()}
        </button>
      }
    >
      {(href) => (
        <A href={href()} class={cls()}>
          {inner()}
        </A>
      )}
    </Show>
  );
}
