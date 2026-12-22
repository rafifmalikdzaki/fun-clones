import { useParams } from "@solidjs/router";
import { A } from "../components/Link";
import { For, Show } from "solid-js";
import { blogCategories, postBySlug, postsByCategory } from "../content/blog";

export function BlogIndex() {
  const params = useParams();
  const category = () => params.category ?? "all";
  const posts = () => postsByCategory(category());

  return (
    <>
      <section class="wrap page-hero">
        <h1>Baseten blog</h1>
      </section>
      <section class="wrap">
        <div class="filters">
          <For each={blogCategories}>
            {(item) => (
              <A
                href={item.id === "all" ? "/blog" : `/blog/category/${item.id}`}
                class="chip"
                aria-pressed={category() === item.id ? "true" : "false"}
              >
                {item.label}
              </A>
            )}
          </For>
        </div>
        <div class="card-grid" style={{ "padding-bottom": "72px" }}>
          <For each={posts()}>
            {(post) => (
              <A href={`/blog/${post.slug}`} class="story-card">
                <p class="kicker">{post.category}</p>
                <h3>{post.title}</h3>
                <p class="muted">{post.authors}</p>
              </A>
            )}
          </For>
        </div>
      </section>
    </>
  );
}

export function BlogPost() {
  const params = useParams();
  const post = () => postBySlug(params.slug ?? "");
  return (
    <Show when={post()} fallback={<section class="wrap page-hero"><h1>Post not found</h1></section>}>
      {(item) => (
        <article class="wrap page-hero prose">
          <p class="kicker">{item().category}</p>
          <h1 style={{ "max-width": "18ch" }}>{item().title}</h1>
          <p class="muted">{item().authors}</p>
          <p class="lede">{item().dek}</p>
          <For each={item().body}>{(paragraph) => <p>{paragraph}</p>}</For>
        </article>
      )}
    </Show>
  );
}
