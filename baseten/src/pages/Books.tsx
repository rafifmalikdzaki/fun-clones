import { For } from "solid-js";
import { TalkForm } from "../components/TalkForm";
import { Faq } from "../components/Faq";

const chapters = [
  "Chapter 0: Inference",
  "Chapter 1: Prerequisites",
  "Chapter 2: Models",
  "Chapter 3: Hardware",
  "Chapter 4: Software",
  "Chapter 5: Techniques",
  "Chapter 6: Modalities",
  "Chapter 7: Production",
];

export function InferenceEngineering() {
  return (
    <>
      <section class="wrap page-hero">
        <h1>Inference Engineering</h1>
        <p class="lede">A book for engineers who want to understand the technologies that power every AI company and application in the world.</p>
      </section>
      <section class="wrap section prose">
        <p>Inference is the most valuable category in AI, but inference engineering is still in its infancy. Inference engineers work across the stack from CUDA to Kubernetes in pursuit of faster, less expensive, more reliable serving of generative AI models in production.</p>
        <h2>Table of contents</h2>
        <For each={chapters}>{(chapter) => <p>{chapter}</p>}</For>
        <p>This clone includes the landing page and download form. Book chapters are out of scope.</p>
      </section>
      <section class="wrap section">
        <h2>Common Questions</h2>
        <Faq
          items={[
            { q: "What is inference?", a: "Inference is the process of running an AI model in production to generate output in response to user queries." },
            { q: "Do I need to be an engineer to read it?", a: "Inference Engineering is written for technically-minded people of all backgrounds. After the first pages, a basic familiarity with coding helps." },
            { q: "Is there an audiobook?", a: "Yes. The free digital download includes the audiobook on the live site. This clone keeps the form local." },
          ]}
        />
      </section>
    </>
  );
}

export function DigitalDownload() {
  return (
    <section class="wrap page-hero">
      <h1>Inference Engineering</h1>
      <p class="lede">Fill out this form and the live site would email a PDF, EPUB, and audiobook. This clone keeps the form local.</p>
      <div style={{ "margin-top": "32px" }}>
        <TalkForm title="download request" />
      </div>
    </section>
  );
}

export function HarnessGuide() {
  return (
    <>
      <section class="wrap page-hero">
        <h1>An engineer's guide to harnesses</h1>
        <p class="lede">The state of harnesses today, how to optimize them for performance, and where they are going.</p>
      </section>
      <section class="wrap section prose">
        <p>If the model is the source of intelligence, then the harness is what makes that intelligence useful. A harness is the scaffolding that surrounds the model to manage context, tool calls, I/O, and guardrails.</p>
      </section>
      <section class="wrap section">
        <Faq
          items={[
            { q: "What is a harness?", a: "A harness is everything wrapped around a model that turns raw intelligence into useful work. Claude Code, Codex, OpenCode, and Cursor Agent are harnesses." },
            { q: "Do I need to be an engineer to read this?", a: "No. The guide covers topics for non-engineers too, plus deeper material on routing, caching, and post-training." },
          ]}
        />
      </section>
    </>
  );
}
