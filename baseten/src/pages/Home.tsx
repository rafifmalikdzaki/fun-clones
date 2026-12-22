import { For, createEffect, createSignal } from "solid-js";
import { A } from "../components/Link";
import { Button } from "../components/Button";
import { IsoArt } from "../components/IsoArt";
import { Reveal } from "../components/Reveal";
import { products, type ProductSlug } from "../content/products";

const stories = [
  {
    company: "OpenEvidence",
    blurb: "OpenEvidence's AI-powered search platform provides fast, accurate, and up-to-date medical information at the point of care.",
    quote: "Baseten supports billions of custom, fine-tuned LLM calls per week from OpenEvidence, serving high-stakes medical information to healthcare providers in every major healthcare facility in the country. If you see a doctor today, chances are that they are leveraging OpenEvidence for up-to-date medical information.",
    person: "Zachary Ziegler, Co-Founder and CTO",
    href: "/resources/customers/openevidence-delivers-instant-medical-information-with-baseten",
    metrics: [
      { value: "160ms", label: "end-to-end latency" },
      { value: "6x", label: "Faster deployments" },
    ],
    related: [
      { href: "/blog", label: "How we built Multi-cloud Capacity Management (MCM)" },
      { href: "/resources/customers/latent-delivers-pharmaceutical-search-with-baseten", label: "Latent delivers pharmaceutical search with 99.999% uptime on Baseten" },
      { href: "/resources/customers/zed-industries-serves-2x-faster-code-completions-with-baseten", label: "How Zed is reimagining the code editor from the ground up" },
    ],
  },
  {
    company: "HubSpot",
    blurb: "HubSpot serves models across marketing, sales, and support products without owning the serving stack.",
    quote: "Working with Baseten has allowed us to focus less time on our serving and capacity needs and more on the quality of the output we’re getting from the models.",
    person: "Brian LaMattina, VP of Engineering",
    href: "/resources/customers",
    metrics: [],
    related: [
      { href: "/resources/customers/world-labs", label: "How World Labs is building large world models, pushing the boundaries of 3D" },
      { href: "/resources/customers/writer", label: "How Writer helps businesses transform with AI" },
      { href: "/resources/customers/scaled-cognition-offers-ultra-fast-ai-agents-you-can-trust", label: "Scaled Cognition offers ultra-fast AI agents you can trust" },
    ],
  },
  {
    company: "Hebbia",
    blurb: "Hebbia is the leader in institutional intelligence trusted by leading asset managers, bankers, advisors, and Fortune 500 companies for high-stakes decisions.",
    quote: "The reason why we came to Baseten in the first place was the latency requirements. With our bursty workloads, we got queued for our requests similar to any other user of AI. And our customers don't care about who's queuing you.",
    person: "Aabhas Sharma, CTO",
    href: "/resources/customers/hebbia",
    metrics: [],
    related: [
      { href: "/resources/customers/wispr-flow", label: "Wispr Flow creates fast and accurate voice dictation on Baseten" },
      { href: "/resources/customers/rime", label: "How Rime.ai achieved state-of-the-art p99 latencies on Baseten" },
      { href: "/resources/customers/opencode", label: "How OpenCode powers the AI coding agent developers rely on every day" },
    ],
  },
  {
    company: "Parallel",
    blurb: "Parallel runs open-source models on dedicated deployments with cache-aware routing for agent conversations.",
    quote: "Open-source models can give us the same quality as small closed-source models on certain use cases at about a third of the cost. But to actually run those workloads properly, we needed dedicated deployments with KV cache-aware routing — otherwise every turn in the conversation resets and you lose the whole benefit.",
    person: "Matt Lee, Engineering Lead",
    href: "/resources/customers/how-parallel-web-systems-pioneers-programmatic-web-with-high-throughput-agentic-i",
    metrics: [],
    related: [
      { href: "/resources/customers/superhuman", label: "Superhuman achieves 80% faster embedding model inference with Baseten" },
      { href: "/resources/customers/how-speechifyai-built-its-voice-agent-pipeline", label: "How SpeechifyAI built an ultra-low-latency voice agent without compromising on voice quality" },
      { href: "/resources/customers/sully-ai-returns-30m-clinical-minutes-using-open-source", label: "How Sully.ai returned 30M+ clinical minutes to healthcare using open-source models." },
    ],
  },
  {
    company: "Notion",
    blurb: "Notion productionizes models in days and serves meeting notes with lower latency.",
    quote: "Baseten lets us productionize our models in days, not months.",
    person: "Simon Last, Co-Founder",
    href: "/resources/customers/how-notion-acheived-2-3x-lower-latency-with-ai-meeting-notes",
    metrics: [],
    related: [
      { href: "/resources/customers/speechify-real-time-text-to-speech", label: "How Speechify makes audio the default with real-time text-to-speech" },
      { href: "/resources/customers/patreon", label: "Patreon saves nearly $600k/year in ML resources with Baseten" },
      { href: "/resources/customers/how-gamma-makes-building-presentations-criminally-fun", label: "How Gamma makes building presentations criminally fun" },
    ],
  },
];

const featured: Record<ProductSlug, { company: string; quote: string; person: string }> = {
  "dedicated-inference": {
    company: "HubSpot",
    quote: "Through the partnership with Baseten, we have the ability to serve different types of models, which means that my team can really focus on the ones that are the best fit.",
    person: "Brian LaMattina, VP of Engineering",
  },
  "model-apis": {
    company: "Notion",
    quote: "Baseten lets us productionize our models in days, not months.",
    person: "Simon Last, Co-Founder",
  },
  training: {
    company: "Writer",
    quote: "Writer launched industry-specific LLMs for medicine and finance and increased tokens per second by 60%.",
    person: "Writer",
  },
  sandboxes: {
    company: "OpenCode",
    quote: "How OpenCode powers the AI coding agent developers rely on every day.",
    person: "OpenCode",
  },
  grid: {
    company: "Unblocked",
    quote: "How Unblocked shifted to multi-model intelligence for lower cost per task.",
    person: "Unblocked",
  },
};

export default function Home() {
  const [shown, setShown] = createSignal(false);
  const [workload, setWorkload] = createSignal<ProductSlug>("dedicated-inference");
  createEffect(
    () => true,
    () => {
      setShown(true);
    },
  );
  const active = () => products.find((product) => product.slug === workload()) ?? products[0]!;

  return (
    <>
      <section class="hero wrap">
        <div class={`t-stagger ${shown() ? "is-shown" : ""}`}>
          <h1>
            <span class="t-stagger-line">The open frontier is</span>
            <span class="t-stagger-line t-stagger-line--2">built on Baseten</span>
          </h1>
        </div>
        <div class="hero-board">
          <div class="hero-copy-col">
            <p class="lede">
              Baseten brings inference, training, and execution together on one platform to power the fastest growing companies in the world.
            </p>
            <div class="hero-actions">
              <Button href="/login">Start building</Button>
              <Button href="/talk-to-us" variant="white">Talk to an engineer</Button>
            </div>
          </div>
          <div class="home-hero-stage">
            <IsoArt class="hero-stage" variant="hero" />
            <div class="product-strip">
              <A href="/products/dedicated-inference" class="product-card t-learn">
                <div class="product-marks" aria-hidden="true">
                  <i style={{ background: "#19e76e" }} />
                  <i style={{ background: "#f4c7ef" }} />
                  <i style={{ background: "#cfe4ff" }} />
                  <i style={{ background: "#f7d7b0" }} />
                  <i style={{ background: "#c9b6ff" }} />
                </div>
                <h3>Dedicated Inference</h3>
                <p>Scale custom models with performance tuned to your workload.</p>
              </A>
            </div>
          </div>
        </div>
        <div class="logo-mosaic" aria-label="Customers">
          <For each={["Abridge", "Canva", "Cognition", "coinbase", "CURSOR", "DATADOG", "duolingo", "Harvey", "HubSpot", "Jump", "mercado libre", "OpenEvidence", "ramp", "Vercel", "wayfair", "Notion", "Gamma", "Writer"]}>
            {(name) => <div class="logo-tile">{name}</div>}
          </For>
        </div>
      </section>

      <section class="wrap reveal wide">
        <Reveal text="Scale beyond the frontier with intelligence that is durable: data you own, costs you can control, and the freedom to choose the best models for the task. Built for performance and reliability, with engineers who work as an extension of your team." />
      </section>

      <section class="section wrap">
        <p class="section-kicker">OUR PRODUCTS</p>
        <h2>Built for every AI workload</h2>
        <div class="workload">
          <div class="workload-list">
            <For each={products}>
              {(product) => (
                <button
                  type="button"
                  class="t-focus-ring"
                  aria-pressed={workload() === product.slug ? "true" : "false"}
                  onClick={() => setWorkload(product.slug)}
                >
                  <strong>{product.nav}</strong>
                  <span>{product.homeBlurb}</span>
                </button>
              )}
            </For>
          </div>
          <div class="workload-scene">
            <IsoArt variant="buildings" seed={products.findIndex((product) => product.slug === workload()) + 3} />
          </div>
          <aside class="workload-feature">
            <p class="kicker">Featured customer</p>
            <strong>{featured[workload()].company}</strong>
            <blockquote>“{featured[workload()].quote}”</blockquote>
            <p class="muted">{featured[workload()].person}</p>
            <Button href={`/products/${active().slug}`}>Explore {active().nav}</Button>
          </aside>
        </div>
      </section>

      <section class="section wrap">
        <p class="section-kicker">OUTCOMES</p>
        <h2>Keep serving when it matters most.</h2>
        <p class="lede">Deliver 99.99% uptime with resilient infrastructure, multi-cloud capacity, and failover to keep you online through disruptions.</p>
        <For each={stories}>
          {(item) => (
            <article class="story">
              <div class="story-copy">
                <p class="kicker">{item.company}</p>
                <p>{item.blurb}</p>
                <p class="muted">{item.person}</p>
                <A href={item.href} class="t-learn">Read customer story</A>
                <div class="related">
                  <For each={item.related}>
                    {(link) => <A href={link.href}>{link.label}</A>}
                  </For>
                </div>
              </div>
              <div class="story-quote">
                <blockquote>“{item.quote}”</blockquote>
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

      <section class="section wrap" style={{ "text-align": "center" }}>
        <p class="section-kicker">GET STARTED</p>
        <h2 style={{ "max-width": "none", margin: "0 auto 24px" }}>
          Built to scale.
          <br />
          Ready to serve.
        </h2>
        <div class="hero-actions" style={{ "justify-content": "center" }}>
          <Button href="/products/dedicated-inference">Start deploying</Button>
          <Button href="/talk-to-us" variant="white">Talk to an engineer</Button>
        </div>
      </section>
      <section class="section wrap">
        <div class="scale-board">
          <IsoArt variant="metrics" seed={9} />
          <div class="scale-metrics">
            <article>
              <div class="idx">001</div>
              <span class="muted">Uptime</span>
              <strong>99.99%</strong>
            </article>
            <article>
              <div class="idx">002</div>
              <span class="muted">Cloud providers</span>
              <strong>20+</strong>
            </article>
            <article>
              <div class="idx">003</div>
              <span class="muted">daily inference calls</span>
              <strong>16B+</strong>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
