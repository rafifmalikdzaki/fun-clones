import { Show, createSignal } from "solid-js";
import { Button } from "./Button";

export function TalkForm(props: { title: string }) {
  const [sent, setSent] = createSignal(false);
  const [email, setEmail] = createSignal("");

  return (
    <Show
      when={!sent()}
      fallback={
        <div class="confirm">
          Thanks. This clone stored nothing and sent nothing. A real Baseten form would follow up from here.
        </div>
      }
    >
      <form
        class="form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!email().includes("@")) return;
          setSent(true);
        }}
      >
        <label>
          Work email
          <input
            class="t-focus-ring"
            type="email"
            required
            value={email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
          />
        </label>
        <label>
          Company
          <input class="t-focus-ring" name="company" />
        </label>
        <label>
          What are you building?
          <textarea class="t-focus-ring" rows={4} />
        </label>
        <Button type="submit">Send {props.title}</Button>
      </form>
    </Show>
  );
}
