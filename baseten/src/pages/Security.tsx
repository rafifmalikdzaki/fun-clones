import { A } from "../components/Link";
import { For } from "solid-js";
import { Button } from "../components/Button";
import { Faq } from "../components/Faq";
import { IsoArt } from "../components/IsoArt";
import { securityFaqs } from "../content/security";

const highlights = [
  { title: "Your inputs and outputs aren’t stored", body: "Serve models with zero retention of inference inputs and outputs by default, plus encryption in transit and at rest. Protect sensitive customer and proprietary data as models run." },
  { title: "Detection in seconds", body: "Baseten layers hardened infrastructure, workload isolation, and AI-assisted detection and response to limit the impact of attacks. Agentic red teaming helps us find and patch vulnerabilities sooner." },
  { title: "Security across every cloud", body: "Baseten applies consistent security controls across 100+ clusters and 20+ clouds. Isolated workloads, cluster-scoped credentials, and continuous monitoring contain threats wherever your workloads run." },
];

const trust = [
  { idx: "01", title: "Protect the workload", body: "Run sensitive inference with encryption, workload isolation, and clear data-retention practices. Align networking and deployment choices with your security requirements." },
  { idx: "02", title: "Govern access and change", body: "Control who can deploy, configure, and operate production AI. Use enterprise identity, role-based permissions, and reviewed release workflows to keep access and changes accountable." },
  { idx: "03", title: "Address model risk", body: "Safety extends beyond protecting data. Evaluate models for your use case, define acceptable behavior, and plan how your application should respond to unsafe outputs, sensitive-data exposure, or attempts to redirect it." },
  { idx: "04", title: "Put boundaries around actions", body: "A model’s response should not become unrestricted permission to act. Define which tools, data, and systems an agent can reach—and where sensitive actions require validation or human approval." },
];

const controls = [
  { title: "Zero data retention by default", body: "Protect your inference data with zero data retention by default for Model APIs and synchronous Dedicated Inference. For optional asynchronous inference, inputs are queued for up to 72 hours; outputs aren’t stored." },
  { title: "Manage access", body: "Centralize authentication with SSO and manage permissions with role-based access controls. Use service accounts to automate workflows without sharing human credentials." },
  { title: "Deploy in your region", body: "Select a region for your GPU model deployment and keep every replica in that region. Route requests through a regional endpoint to support your data residency and compliance requirements." },
  { title: "Protect data and artifacts", body: "Securely connect your data with native cloud IAM integrations. With BYOK encryption, exercise independent control over access to model weights and payloads." },
  { title: "Constrain network exposure", body: "Enforce isolation and segregation through fine-grained network policies. Control how workloads connect to keep production traffic aligned with your security guidelines." },
  { title: "Simplify the security review", body: "Streamline your security review with SOC 2 Type II attestation, HIPAA support with a BAA, and supporting documentation in the Baseten Trust Center." },
  { title: "Secure production", body: "Restrict who can change production, keep experimentation separate, and version, promote, and roll back deployments with supported workflows." },
];

const deployments = [
  {
    title: "Baseten Cloud Fully managed",
    items: ["AWS", "GCP", "20+ Providers", "50+ Regions"],
    body: "Baseten operates the infrastructure on its multi-cloud capacity pool. Traffic to your endpoints is encrypted in transit. The fastest path to production with no infrastructure to run, encryption in transit and ZDR by default.",
  },
  {
    title: "Dedicated infrastructure Managed by Baseten",
    items: ["Dedicated compute", "Private connectivity"],
    body: "Run inference in an isolated environment dedicated to your organization. Baseten provisions and operates the compute and networking, so you get the benefits of single-tenant infrastructure without running it in your own cloud.",
  },
  {
    title: "Your cloud, your control.",
    items: ["Your VPC", "Your GPUs"],
    body: "Run Baseten’s inference stack in your own cloud. Model inputs and outputs stay in your VPC, and you control network access. Baseten manages the control plane for deployment and orchestration.",
  },
];

export default function Security() {
  return (
    <>
      <section class="wrap page-hero split">
        <h1 style={{ "max-width": "18ch" }}>
          Security at the foundation.
          <br />
          Safety across the stack.
        </h1>
        <div class="hero-actions">
          <Button href="/talk-to-us">Talk to an engineer</Button>
          <Button href="/docs" variant="white">Read the security docs</Button>
        </div>
      </section>
      <section class="wrap">
        <IsoArt variant="city" seed={5} />
      </section>
      <section class="section wrap card-grid">
        <For each={highlights}>
          {(item) => (
            <article class="panel">
              <h3>{item.title}</h3>
              <p class="muted">{item.body}</p>
            </article>
          )}
        </For>
      </section>
      <section class="section wrap">
        <h2>Trust across the entire AI stack</h2>
        <div class="trust-grid">
          <For each={trust}>
            {(item) => (
              <article class="panel">
                <p class="kicker">{item.idx}</p>
                <h3>{item.title}</h3>
                <p class="muted">{item.body}</p>
              </article>
            )}
          </For>
        </div>
      </section>
      <section class="section wrap">
        <h2>Enterprise security controls.</h2>
        <div class="feature-grid">
          <For each={controls}>
            {(item) => (
              <article class="panel">
                <h3>{item.title}</h3>
                <p class="muted">{item.body}</p>
              </article>
            )}
          </For>
        </div>
      </section>
      <section class="section wrap">
        <h2>Scale fast. In our cloud, or in yours.</h2>
        <div class="deploy-grid">
          <For each={deployments}>
            {(item) => (
              <article class="panel">
                <h3>{item.title}</h3>
                <div class="model-pills" style={{ "margin": "12px 0" }}>
                  <For each={item.items}>{(pill) => <span>{pill}</span>}</For>
                </div>
                <p class="muted">{item.body}</p>
              </article>
            )}
          </For>
        </div>
      </section>
      <section class="section wrap">
        <h2>Security that scales with you.</h2>
        <div class="compliance-row">
          <article><strong>SOC 2 Type II</strong></article>
          <article><strong>SOC 3</strong></article>
          <article><strong>HIPAA</strong></article>
        </div>
      </section>
      <section class="section wrap">
        <h2>Frequently asked questions about security on Baseten</h2>
        <Faq items={securityFaqs} />
        <p style={{ "margin-top": "24px" }}>
          <A href="/security/vdp">Vulnerability disclosure</A>
          {" · "}
          <A href="/security/thanks">Researcher acknowledgments</A>
        </p>
      </section>
    </>
  );
}
