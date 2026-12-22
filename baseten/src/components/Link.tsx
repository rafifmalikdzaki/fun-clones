import { useHref } from "@solidjs/router";
import type { ParentProps } from "solid-js";

export function A(
  props: ParentProps<{
    href: string;
    class?: string;
    "aria-label"?: string;
    "aria-pressed"?: "true" | "false";
    "aria-current"?: "page";
  }>,
) {
  const href = useHref(() => props.href);
  return (
    <a
      href={href()}
      class={props.class}
      aria-label={props["aria-label"]}
      aria-pressed={props["aria-pressed"]}
      aria-current={props["aria-current"]}
    >
      {props.children}
    </a>
  );
}
