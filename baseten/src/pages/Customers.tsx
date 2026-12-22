import { useParams } from "@solidjs/router";
import { A } from "../components/Link";
import { For, Show } from "solid-js";
import { customerBySlug, customerStories } from "../content/customers";

export function CustomersIndex() {
  return (
    <>
      <section class="wrap page-hero">
        <h1>The most ambitious teams build on Baseten.</h1>
        <p class="lede">From AI-native startups to global enterprises, Baseten provides the infrastructure teams rely on to build, ship, and scale the next generation of AI products.</p>
      </section>
      <section class="wrap metrics" style={{ "margin-bottom": "48px" }}>
        <div><strong>$1.9M</strong><span class="muted">saved via model training</span></div>
        <div><strong>2-3x</strong><span class="muted">lower latency with AI meeting notes</span></div>
        <div><strong>3x</strong><span class="muted">cost-savings vs. closed-source</span></div>
      </section>
      <section class="wrap section">
        <h2>Powered by Baseten</h2>
        <div class="card-grid">
          <For each={customerStories}>
            {(story) => (
              <A href={`/resources/customers/${story.slug}`} class="story-card">
                <p class="kicker">{story.company}</p>
                <h3>{story.title}</h3>
                <p class="muted">{story.summary}</p>
              </A>
            )}
          </For>
        </div>
      </section>
    </>
  );
}

export function CustomerStory() {
  const params = useParams();
  const story = () => customerBySlug(params.slug ?? "");

  return (
    <Show when={story()} fallback={<section class="wrap page-hero"><h1>Story not found</h1></section>}>
      {(item) => (
        <article class="wrap page-hero prose">
          <p class="kicker">{item().company}</p>
          <h1 style={{ "max-width": "18ch" }}>{item().title}</h1>
          <p class="lede">{item().summary}</p>
          <p><strong>Industry</strong> {item().industry}</p>
          <p><strong>Workload</strong> {item().workload}</p>
          <p><strong>Primary result</strong> {item().result}</p>
          <div class="metrics" style={{ "margin": "32px 0" }}>
            <For each={item().metrics}>
              {(metric) => (
                <div>
                  <strong>{metric.value}</strong>
                  <span class="muted">{metric.label}</span>
                </div>
              )}
            </For>
          </div>
          <p>
            {item().company} uses Baseten so the team can spend more time on the product and less time on serving, capacity, and model operations. This clone page uses one story template fed by the customer content module.
          </p>
          <p><A href="/resources/customers">All customer stories</A></p>
        </article>
      )}
    </Show>
  );
}
