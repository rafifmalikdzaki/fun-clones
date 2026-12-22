import { useLocation } from "@solidjs/router";
import { Show, createEffect, type ParentProps } from "solid-js";
import { applyMotionPreference, prefersReducedMotion } from "../motion/reduced";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Shell(props: ParentProps) {
  const location = useLocation();

  createEffect(
    () => prefersReducedMotion(),
    (reduced) => {
      applyMotionPreference(reduced);
    },
  );

  createEffect(
    () => location.pathname,
    () => {
      window.scrollTo(0, 0);
    },
  );

  return (
    <div class="site">
      <Header />
      <main>
        <Show when={location.pathname} keyed>
          <div class="route-enter">{props.children}</div>
        </Show>
      </main>
      <Footer />
    </div>
  );
}
