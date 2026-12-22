import { useParams } from "@solidjs/router";
import { A } from "../components/Link";
import { For, Show } from "solid-js";
import { articleBySlug, articles } from "../content/articles";

export function ArticlesIndex() {
  return (
    <>
      <section class="wrap page-hero">
        <h1>Inference Engineering</h1>
      </section>
      <section class="wrap card-grid" style={{ "padding-bottom": "72px" }}>
        <For each={articles}>
          {(article) => (
            <A href={`/articles/${article.slug}`} class="story-card">
              <p class="kicker">{article.category}</p>
              <h3>{article.title}</h3>
              <p class="muted">{article.author}</p>
            </A>
          )}
        </For>
      </section>
    </>
  );
}

export function ArticlePage() {
  const params = useParams();
  const article = () => articleBySlug(params.slug ?? "");
  return (
    <Show when={article()} fallback={<section class="wrap page-hero"><h1>Article not found</h1></section>}>
      {(item) => (
        <article class="wrap page-hero prose">
          <p class="kicker">{item().category}</p>
          <h1 style={{ "max-width": "18ch" }}>{item().title}</h1>
          <p class="muted">{item().author}</p>
          <p class="lede">{item().dek}</p>
          <For each={item().body}>{(paragraph) => <p>{paragraph}</p>}</For>
        </article>
      )}
    </Show>
  );
}
