import { Show, createEffect } from "solid-js";
import { Shell } from "./components/Shell";
import { ToastHost } from "./components/ToastHost";
import { StoreProvider, useStore } from "./data/store";
import { UiProvider } from "./data/ui";
import { applyMotionPreference, prefersReducedMotion } from "./motion/reduced";
import SignIn from "./pages/SignIn";
import { Router } from "./router";

function Gate() {
  const store = useStore();

  createEffect(
    () => prefersReducedMotion(store.reducedMotion()),
    (reduced) => {
      applyMotionPreference(reduced);
    },
  );

  return (
    <Show
      when={store.snapshot().settings.signedIn}
      fallback={
        <>
          <SignIn />
          <ToastHost />
        </>
      }
    >
      <Router>
        {(props) => (
          <UiProvider>
            <Shell>
              <Show
                when={store.ready()}
                fallback={
                  <div class="t-skel skeleton-page">
                    <div class="t-skel-skeleton" />
                    <div class="t-skel-content is-revealed">Loading Garnaco Project…</div>
                  </div>
                }
              >
                {props.children}
              </Show>
            </Shell>
            <ToastHost />
          </UiProvider>
        )}
      </Router>
    </Show>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Gate />
    </StoreProvider>
  );
}
