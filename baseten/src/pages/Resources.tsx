import { Button } from "../components/Button";
import { For } from "solid-js";
import { roles } from "../content/careers";
import { resourcesByKind, type ResourceItem } from "../content/resources";

export function ResourcesIndex() {
  return <ResourceList title="Learn, Build, Deploy" items={resourcesByKind("all")} />;
}

export function ResourceType(props: { kind: ResourceItem["kind"]; title: string }) {
  return <ResourceList title={props.title} items={resourcesByKind(props.kind)} />;
}

function ResourceList(props: { title: string; items: ReturnType<typeof resourcesByKind> }) {
  return (
    <>
      <section class="wrap page-hero">
        <h1>{props.title}</h1>
      </section>
      <section class="wrap card-grid" style={{ "padding-bottom": "72px" }}>
        <For each={props.items}>
          {(item) => (
            <article class="panel">
              <p class="kicker">{item.kind}</p>
              <h3>{item.title}</h3>
              <p class="muted">{item.meta}</p>
            </article>
          )}
        </For>
      </section>
    </>
  );
}

export function Careers() {
  return (
    <>
      <section class="wrap page-hero">
        <h1>Inference will be the largest market ever created</h1>
        <p class="lede">
          The future won’t be a few massive models built by a handful of labs. It’ll be millions of specialized models embedded into every product, workflow, and experience.
        </p>
      </section>
      <section class="wrap section">
        <h2>Open Roles</h2>
        <For each={roles}>
          {(role) => (
            <div class="role-row">
              <strong>{role.title}</strong>
              <span class="muted">{role.team}</span>
              <span class="muted">{role.locations}</span>
              <Button href="/talk-to-us">Apply</Button>
            </div>
          )}
        </For>
      </section>
    </>
  );
}
