import { useLocation } from "@solidjs/router";
import { For, Show } from "solid-js";
import { legalBySlug } from "../content/legal";

export default function Legal() {
  const location = useLocation();
  const page = () => legalBySlug(location.pathname.replace(/^\//, ""));

  return (
    <Show when={page()} fallback={<section class="wrap page-hero"><h1>Page not found</h1></section>}>
      {(item) => (
        <article class="wrap page-hero prose">
          <h1 style={{ "max-width": "18ch" }}>{item().title}</h1>
          <p class="muted">{item().updated}</p>
          <For each={item().sections}>
            {(section) => (
              <>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </>
            )}
          </For>
        </article>
      )}
    </Show>
  );
}
