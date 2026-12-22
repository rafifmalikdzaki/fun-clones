import { For, createSignal } from "solid-js";
import { Button } from "../components/Button";
import {
  gpuPricing,
  loopPricing,
  pricingSections,
  sandboxCompute,
  sandboxImages,
  sandboxStorage,
  tokenPricing,
} from "../content/pricing";

export default function Pricing() {
  const [section, setSection] = createSignal<(typeof pricingSections)[number]["id"]>("model-apis");

  return (
    <>
      <section class="wrap page-hero center pricing-hero">
        <h1>
          Pricing that scales with you.
          <br />
          From your first token to your trillionth.
        </h1>
        <p class="lede">Pay for what you use, or work with us to secure capacity and pricing for production workloads.</p>
      </section>
      <section class="wrap split-cards">
        <article class="panel">
          <p class="kicker">Pay as you go</p>
          <h3>Start building today</h3>
          <p class="muted">No contracts or capacity planning. Use Model APIs, Dedicated Inference, Training, and Sandboxes with transparent usage-based pricing.</p>
          <ul class="check-list">
            <li>Usage-based pricing</li>
            <li>Scale up or down anytime</li>
            <li>Access across the Baseten platform</li>
          </ul>
          <Button
            block
            onClick={() => document.getElementById("model-apis")?.scrollIntoView({ behavior: "smooth" })}
          >
            View pricing
          </Button>
        </article>
        <article class="panel">
          <p class="kicker">Production scale</p>
          <h3>Secure capacity for production</h3>
          <p class="muted">Running at scale? Work with us on capacity, custom pricing, regions, and support for your workloads.</p>
          <ul class="check-list">
            <li>Volume discounts</li>
            <li>Reserved and priority compute</li>
            <li>Capacity planning and custom terms</li>
          </ul>
          <Button href="/talk-to-us/enterprise-pricing" block>Talk to us</Button>
        </article>
      </section>
      <section class="wrap pricing-layout">
        <nav class="side-nav" aria-label="Pricing">
          <p class="kicker">Pricing</p>
          <For each={pricingSections}>
            {(item) => (
              <button
                type="button"
                class={section() === item.id ? "active" : ""}
                onClick={() => {
                  setSection(item.id);
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {item.label}
              </button>
            )}
          </For>
        </nav>
        <div>
          <div class="table-head" id="model-apis">
            <p class="kicker">Model APIs</p>
            <h3>Token pricing ($ per 1M tokens)</h3>
            <p class="muted">Pay for input, cached input, and output tokens.</p>
          </div>
          <table>
            <thead>
              <tr><th>Model</th><th>Input</th><th>Cache input</th><th>Output</th></tr>
            </thead>
            <tbody>
              <For each={tokenPricing}>
                {(row) => (
                  <tr>
                    <td>{row.model}</td>
                    <td>{row.input}</td>
                    <td>{row.cache}</td>
                    <td>{row.output}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>

          <div class="table-head" id="dedicated-inference">
            <p class="kicker">Dedicated Inference</p>
            <h3>Compute pricing</h3>
            <p class="muted">Dedicated GPU pricing with usage-based billing.</p>
          </div>
          <table>
            <thead>
              <tr><th>GPU</th><th>Memory</th><th>Per Minute</th><th>Approx / hour</th></tr>
            </thead>
            <tbody>
              <For each={gpuPricing}>
                {(row) => (
                  <tr>
                    <td>{row.gpu}</td>
                    <td>{row.memory}</td>
                    <td>{row.minute}</td>
                    <td>{row.hour}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>

          <div class="table-head" id="training">
            <p class="kicker">Training</p>
            <h3>Serverless Loops token pricing ($ per 1M tokens)</h3>
            <p class="muted">Pay for prefill (uncached and cached), sample, and train tokens.</p>
          </div>
          <table>
            <thead>
              <tr><th>Model</th><th>Prefill</th><th>Prefill Cached</th><th>Sample</th><th>Train</th></tr>
            </thead>
            <tbody>
              <For each={loopPricing}>
                {(row) => (
                  <tr>
                    <td>{row.model}</td>
                    <td>{row.prefill}</td>
                    <td>{row.cached}</td>
                    <td>{row.sample}</td>
                    <td>{row.train}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
          <div class="table-head">
            <h3>Training Compute</h3>
            <p class="muted">On-demand GPU pricing for fine-tuning and training.</p>
          </div>
          <table>
            <thead>
              <tr><th>GPU</th><th>Memory</th><th>Per Minute</th><th>Approx / hour</th></tr>
            </thead>
            <tbody>
              <For each={gpuPricing}>
                {(row) => (
                  <tr>
                    <td>{row.gpu}</td>
                    <td>{row.memory}</td>
                    <td>{row.minute}</td>
                    <td>{row.hour}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>

          <div class="table-head" id="sandboxes">
            <p class="kicker">Sandboxes</p>
            <h3>Runtime Pricing</h3>
            <p class="muted">Usage-based CPU, memory, and runtime pricing for isolated agent environments.</p>
          </div>
          <table>
            <thead><tr><th>Compute</th><th>Rate</th></tr></thead>
            <tbody>
              <For each={sandboxCompute}>{(row) => <tr><td>{row.item}</td><td>{row.rate}</td></tr>}</For>
            </tbody>
          </table>
          <table>
            <thead><tr><th>Storage</th><th>Rate</th></tr></thead>
            <tbody>
              <For each={sandboxStorage}>{(row) => <tr><td>{row.item}</td><td>{row.rate}</td></tr>}</For>
            </tbody>
          </table>
          <table>
            <thead><tr><th>Images</th><th>Rate</th></tr></thead>
            <tbody>
              <For each={sandboxImages}>{(row) => <tr><td>{row.item}</td><td>{row.rate}</td></tr>}</For>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
