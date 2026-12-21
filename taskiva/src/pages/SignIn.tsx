import { createSignal } from "solid-js";
import { useStore } from "../data/store";

export default function SignIn() {
  const store = useStore();
  const [email, setEmail] = createSignal("chris.studio@gmail.com");

  return (
    <div class="signin">
      <form
        class="signin-card t-stagger is-shown"
        onSubmit={(event) => {
          event.preventDefault();
          void store.saveSettings({
            signedIn: true,
            displayName: "Chris Studio",
            email: email(),
          });
        }}
      >
        <div class="brand-mark">T</div>
        <h1 class="t-stagger-line t-stagger-line--1">Sign in to Taskiva</h1>
        <p class="t-stagger-line t-stagger-line--2">Local workspace for Garnaco St</p>
        <label>
          Email
          <input
            class="t-focus-ring"
            type="email"
            value={email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
          />
        </label>
        <button class="btn btn-dark t-press t-focus-ring" type="submit">
          Continue as Chris Studio
        </button>
      </form>
    </div>
  );
}
