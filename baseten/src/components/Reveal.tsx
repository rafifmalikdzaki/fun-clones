import { For, createEffect, createSignal } from "solid-js";
import { prefersReducedMotion } from "../motion/reduced";

export function Reveal(props: { text: string }) {
  const words = () => props.text.split(" ");
  const [progress, setProgress] = createSignal(prefersReducedMotion() ? 1 : 0);
  let root: HTMLParagraphElement | undefined;

  createEffect(
    () => true,
    () => {
      const onScroll = () => {
        if (prefersReducedMotion()) {
          setProgress(1);
          return;
        }
        const node = root;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.28;
        const raw = (start - rect.top) / (start - end);
        setProgress(Math.max(0, Math.min(1, raw)));
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    },
  );

  return (
    <p
      ref={(element) => {
        root = element;
      }}
    >
      <For each={words()}>
        {(word, index) => {
          const filled = () => index() / Math.max(words().length - 1, 1) <= progress();
          return (
            <span style={{ color: filled() ? "#000" : "#c5c5c5" }}>
              {word}{" "}
            </span>
          );
        }}
      </For>
    </p>
  );
}
