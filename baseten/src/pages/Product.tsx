import { useParams } from "@solidjs/router";
import { For, Show } from "solid-js";
import { A } from "../components/Link";
import { Button } from "../components/Button";
import { IsoArt } from "../components/IsoArt";
import { productBySlug, products } from "../content/products";

export default function Product() {
  const params = useParams();
  const product = () => productBySlug(params.slug ?? "");

  return (
    <Show when={product()} fallback={<section class="wrap page-hero"><h1>Product not found</h1></section>}>
      {(page) => (
        <>
          <section class="wrap" style={{ "padding-top": "24px" }}>
            <div class="product-hero">
              <IsoArt variant={page().slug === "grid" ? "grid" : "buildings"} seed={page().slug.length} />
              <nav class="product-rail" aria-label="Products">
                <For each={products}>
                  {(item) => (
                    <A href={`/products/${item.slug}`} aria-current={item.slug === page().slug ? "page" : undefined}>
                      <strong>{item.nav}</strong>
                    </A>
                  )}
                </For>
              </nav>
            </div>
          </section>
          <section class="wrap page-hero split">
            <h1>{page().title}</h1>
            <div>
              <p class="lede">{page().lede}</p>
              <div class="hero-actions">
                <Button href={page().slug === "grid" ? "/talk-to-us/request-access-grid" : "/login"}>{page().cta}</Button>
                <Button href="/talk-to-us" variant="white">Talk to an engineer</Button>
              </div>
            </div>
          </section>
          <section class="wrap logos" aria-label="Customers">
            <span>Abridge</span>
            <span>Canva</span>
            <span>Cognition</span>
            <span>Cursor</span>
            <span>Gamma</span>
            <span>HubSpot</span>
            <span>Notion</span>
            <span>OpenEvidence</span>
          </section>
          <section class="section wrap">
            <h2>{page().sections[0]?.heading}</h2>
            <p class="lede">{page().sections[0]?.body}</p>
            <div class="feature-grid" style={{ "margin-top": "32px" }}>
              <For each={page().features.slice(0, 4)}>
                {(feature) => (
                  <article class="panel">
                    <h3>{feature.title}</h3>
                    <p class="muted">{feature.body}</p>
                  </article>
                )}
              </For>
            </div>
          </section>
          <section class="section wrap">
            <For each={page().cases}>
              {(item) => (
                <article class="story">
                  <div class="story-copy">
                    <p class="kicker">{item.company}</p>
                    <blockquote>“{item.quote}”</blockquote>
                    <p class="muted">{item.person}</p>
                    <A href={item.href} class="t-learn">View case study</A>
                  </div>
                  <div class="story-quote">
                    <div class="story-metrics">
                      <For each={item.metrics}>
                        {(metric) => (
                          <div>
                            <strong>{metric.value}</strong>
                            <span class="muted">{metric.label}</span>
                          </div>
                        )}
                      </For>
                    </div>
                  </div>
                </article>
              )}
            </For>
          </section>
          <section class="section wrap">
            <h2>Deploy, scale, and optimize any model.</h2>
            <p class="lede">Open, closed, and fine-tuned models run with custom performance optimizations on the Baseten Inference Stack.</p>
            <div class="numbered" style={{ "margin-top": "32px" }}>
              <For each={page().steps}>
                {(step, index) => (
                  <article>
                    <div class="idx">0{index() + 1}</div>
                    <div>
                      <h3>{step.title}</h3>
                      <p class="muted">{step.body}</p>
                    </div>
                  </article>
                )}
              </For>
            </div>
            <IsoArt variant="grid" seed={4} />
          </section>
          <section class="section wrap">
            <h2>Inference for teams pushing the frontier.</h2>
            <div class="feature-grid">
              <For each={page().capabilities}>
                {(feature) => (
                  <article class="panel">
                    <h3>{feature.title}</h3>
                    <p class="muted">{feature.body}</p>
                  </article>
                )}
              </For>
            </div>
          </section>
        </>
      )}
    </Show>
  );
}
