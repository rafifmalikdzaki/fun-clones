import { For, Show, createMemo, createSignal } from "solid-js";
import { IsoArt } from "../components/IsoArt";
import { categoryLabel, libraryCategories, libraryModels, type LibraryModel, type ModelCategory } from "../content/library";
import { filterLibrary } from "../lib/library";

function ModelCard(props: { model: LibraryModel }) {
  return (
    <article class="model-card">
      <div>
        <div class="model-pills">
          <Show when={props.model.modelApi}>
            <span>Model API</span>
          </Show>
          <span>{categoryLabel(props.model.category)}</span>
        </div>
        <h3>{props.model.name}</h3>
        <p class="muted">{props.model.publisher}/{props.model.name}</p>
      </div>
      <span class="t-learn">View model</span>
    </article>
  );
}

export default function Library() {
  const [query, setQuery] = createSignal("");
  const [category, setCategory] = createSignal<ModelCategory | "all">("all");
  const models = createMemo(() => filterLibrary(libraryModels, query(), category()));
  const trending = createMemo(() => libraryModels.filter((model) => model.trending));
  const grouped = createMemo(() =>
    libraryCategories
      .filter((item): item is { id: ModelCategory; label: string } => item.id !== "all")
      .map((item) => ({
        ...item,
        models: models().filter((model) => model.category === item.id),
      }))
      .filter((item) => item.models.length > 0),
  );

  return (
    <>
      <section class="wrap library-hero">
        <h1>Model Library</h1>
        <p class="lede">Browse our library of open source models that are ready to deploy behind an API endpoint in seconds.</p>
        <div class="library-objects">
          <IsoArt variant="library" seed={2} />
          <form
            class="library-search"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <input
              class="t-focus-ring"
              placeholder="Search for model name"
              value={query()}
              onInput={(event) => setQuery(event.currentTarget.value)}
              aria-label="Search models"
            />
            <button type="submit" aria-label="Search">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M5 3 L9 7 L5 11" fill="none" stroke="currentColor" stroke-width="1.4" />
              </svg>
            </button>
          </form>
          <IsoArt variant="library" seed={7} />
        </div>
      </section>
      <section class="wrap library-layout">
        <aside class="library-rail">
          <p class="kicker">Find a model</p>
          <p class="muted">By category</p>
          <For each={libraryCategories}>
            {(item) => (
              <button
                type="button"
                class="t-focus-ring"
                aria-pressed={category() === item.id ? "true" : "false"}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            )}
          </For>
        </aside>
        <div>
          <Show when={category() === "all" && query().trim() === ""}>
            <h2>Trending models</h2>
            <div class="card-grid">
              <For each={trending()}>{(model) => <ModelCard model={model} />}</For>
            </div>
          </Show>
          <Show
            when={category() === "all" && query().trim() === ""}
            fallback={
              <>
                <h2 style={{ "margin-top": "32px" }}>{category() === "all" ? "Models" : libraryCategories.find((item) => item.id === category())?.label}</h2>
                <div class="card-grid">
                  <For each={models()} fallback={<p class="muted">No models match that search.</p>}>
                    {(model) => <ModelCard model={model} />}
                  </For>
                </div>
              </>
            }
          >
            <For each={grouped()}>
              {(group) => (
                <>
                  <h2 style={{ "margin-top": "48px" }}>{group.label} models</h2>
                  <div class="card-grid">
                    <For each={group.models}>{(model) => <ModelCard model={model} />}</For>
                  </div>
                </>
              )}
            </For>
          </Show>
        </div>
      </section>
    </>
  );
}
