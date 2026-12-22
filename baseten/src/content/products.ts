export type ProductSlug =
  | "dedicated-inference"
  | "model-apis"
  | "training"
  | "sandboxes"
  | "grid";

export type ProductPage = {
  slug: ProductSlug;
  nav: string;
  menu: string;
  homeBlurb: string;
  title: string;
  lede: string;
  cta: string;
  sections: { heading: string; body: string }[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  capabilities: { title: string; body: string }[];
  cases: {
    company: string;
    quote: string;
    person: string;
    href: string;
    metrics: { value: string; label: string }[];
  }[];
};

export const products: ProductPage[] = [
  {
    slug: "dedicated-inference",
    nav: "Dedicated Inference",
    menu: "Inference for your custom models",
    homeBlurb: "Scale custom models with performance tuned to your workload.",
    title: "Inference for custom models",
    lede: "Run your specialized model on dedicated infrastructure, with global capacity across 20+ clouds, 99.99% uptime, and expert engineers on call 24/7.",
    cta: "Start deploying",
    sections: [
      {
        heading: "Fast, reliable inference with global capacity and expert support.",
        body: "Dedicated Inference keeps custom models online through traffic spikes, GPU shortages, and cloud disruptions.",
      },
    ],
    features: [
      { title: "99.99% uptime", body: "Stay online through traffic spikes, GPU shortages, and cloud disruptions. Multi-cloud capacity and failover keep you up when a single provider or region is constrained." },
      { title: "20+ cloud providers", body: "Multi-cloud capacity (MCM) pools siloed resources into a global GPU supply, giving access to capacity for fast inference under any load." },
      { title: "24/7 support", body: "Partner with the engineers who built the platform. They help you launch, optimize, troubleshoot, and scale." },
      { title: "Built around your p99 target", body: "We benchmark your production workload, identify latency and throughput bottlenecks, and optimize the model and serving stack for your p99 target." },
      { title: "Speculative decoding", body: "Accelerate generation with EAGLE, multi-token prediction, and n-gram speculation—matched to your model and tuned for your traffic." },
      { title: "Custom GPU kernels", body: "Fused kernels, optimized memory access, and asynchronous compute reduce overhead and get more useful work from every GPU." },
    ],
    steps: [
      { title: "Deploy", body: "Go from model weights or a custom Docker container to a production-ready API endpoint in minutes." },
      { title: "Scale", body: "The autoscaler matches replicas to demand, drawing on compute across 20+ clouds while respecting your cloud and geographic preferences." },
      { title: "Optimize", body: "Put the latest model performance research to work to lower inference latency and increase throughput." },
    ],
    capabilities: [
      { title: "Speculative decoding", body: "Accelerate generation with EAGLE, multi-token prediction, and n-gram speculation—matched to your model and tuned for your traffic." },
      { title: "Custom GPU kernels", body: "Fused kernels, optimized memory access, and asynchronous compute reduce overhead and get more useful work from every GPU." },
      { title: "Scheduling and disaggregated serving", body: "Tune request scheduling and, for eligible workloads, separate prefill and decode to reduce interference between prompt processing and token generation." },
      { title: "Quantization tuned to your model", body: "We select FP8 or FP4 quantization based on your model and GPU, then validate output quality with benchmarks and real inference samples." },
      { title: "KV-cache optimization", body: "Reuse cached context and route requests to replicas that already hold it, reducing repeated prompt processing across agent loops, chat, and code generation." },
      { title: "Topology-aware parallelism", body: "Distribute large models across GPUs and nodes using tensor and expert parallelism, tuned to hardware interconnects to reduce communication overhead." },
    ],
    cases: [
      {
        company: "Zed",
        quote: "I want the best possible experience for our users, but also for our company. Baseten has hands down provided both. We really appreciate the level of commitment and support from your entire team.",
        person: "Nathan Sobo, Co-Founder, Zed Industries",
        href: "/resources/customers/zed-industries-serves-2x-faster-code-completions-with-baseten",
        metrics: [{ value: "<80ms", label: "Interface Engineering" }, { value: "3x", label: "Throughput" }],
      },
      {
        company: "OpenEvidence",
        quote: "With Baseten Embeddings Inference, we immediately saw 3x speed improvements. Doctors rely on speed when treating patients, and that improvement has been critical to our product experience. 160 millisecond latency is crazy.",
        person: "Jagath Jai Kumar, Full Stack Engineer, OpenEvidence",
        href: "/resources/customers/openevidence-delivers-instant-medical-information-with-baseten",
        metrics: [{ value: "160ms", label: "end-to-end latency" }, { value: "6x", label: "Faster deployments" }],
      },
    ],
  },
  {
    slug: "model-apis",
    nav: "Model APIs",
    menu: "Serve frontier models on day zero",
    homeBlurb: "Production-ready APIs for frontier models on day zero.",
    title: "The fastest path to production",
    lede: "Serve frontier open models the day they drop. Optimized with our model performance research, so your users get fast, consistent responses at any scale.",
    cta: "Get started",
    sections: [
      {
        heading: "Obsessively engineered at every layer.",
        body: "Model APIs are optimized across routing, batching, caching, speculative decoding, and kernel-level work.",
      },
    ],
    features: [
      { title: "Research-backed performance", body: "Speed that feels natural takes unnatural obsession. We go beyond open-source frameworks with proprietary research for every use case." },
      { title: "Consistent quality", body: "Every model is evaluated against the lab’s published benchmarks before launch and runs at the precision we publish, with no silent downgrades." },
      { title: "Custom capabilities", body: "Open weights are the starting point. Post-training adds capabilities such as vision and decision models, served on Model APIs." },
      { title: "Zero data retention", body: "Model APIs have zero data retention by default. Prompts and outputs are never stored or used for training." },
      { title: "Day zero access", body: "We partner with leading labs on every major model drop, so you get production-ready models on day zero." },
      { title: "Thoughtful deprecation", body: "Get ample notice and a clear migration path before any model is retired." },
    ],
    steps: [
      { title: "Pick a model", body: "Frontier open-source LLMs, optimized for performance, scale, and reliability." },
      { title: "Migrate in three lines of code", body: "Compatible with the OpenAI and Anthropic APIs. Change the base URL, your API key, and the model slug." },
      { title: "Test it on your prompts", body: "Compare models side by side on your own prompts, so you ship the one that performs best on your task." },
      { title: "Run in production with guardrails", body: "Set per-model rate limits and track spend by API key, user, or model." },
    ],
    capabilities: [
      { title: "Research-backed performance", body: "Speed that feels natural takes unnatural obsession. We go beyond open-source frameworks with proprietary research for every use case." },
      { title: "Consistent quality", body: "Every model is evaluated against the lab’s published benchmarks before launch and runs at the precision we publish, with no silent downgrades." },
      { title: "Custom capabilities", body: "Open weights are the starting point. Post-training adds capabilities such as vision and decision models, served on Model APIs." },
      { title: "Zero data retention", body: "Model APIs have zero data retention by default. Prompts and outputs are never stored or used for training." },
      { title: "Day zero access", body: "We partner with leading labs on every major model drop, so you get production-ready models on day zero." },
      { title: "Thoughtful deprecation", body: "Get ample notice and a clear migration path before any model is retired." },
    ],
    cases: [
      {
        company: "HubSpot",
        quote: "Working with Baseten has allowed us to focus less time on our serving and capacity needs and more on the quality of the output we’re getting from the models.",
        person: "Brian LaMattina, VP of Engineering",
        href: "/resources/customers",
        metrics: [{ value: "Day zero", label: "frontier access" }],
      },
    ],
  },
  {
    slug: "training",
    nav: "Training",
    menu: "Outperform closed models with your own",
    homeBlurb: "Train custom models with your own code or Loops, our training SDK.",
    title: "Outperform closed models with your own",
    lede: "Run your own training code or use Loops, our managed training SDK. Deploy your trained model into production on one platform.",
    cta: "Talk to us",
    sections: [
      {
        heading: "From managed training to your own custom code.",
        body: "Loops, Training Jobs, and RL Rollouts cover serverless post-training through multi-node jobs and global sampling fleets.",
      },
    ],
    features: [
      { title: "Loops", body: "Post-train open models through our training SDK, without provisioning or reserving GPUs. Run SFT or RL with your own data and training logic." },
      { title: "Training Jobs", body: "Run your own training code on managed GPUs, from single-node experiments to large, multi-node jobs. SSH workstation access is available to debug." },
      { title: "RL Rollouts", body: "Bring your existing trainer and we help you scale samplers across a global fleet, with delta weight syncs in a few seconds." },
      { title: "Train and deploy on one platform", body: "Deploy models trained with Loops directly to Dedicated Inference. The model that you train is the model that you serve." },
      { title: "Your Training. Your IP.", body: "You keep full ownership of your models, training scripts, data, and artifacts." },
      { title: "Enterprise Security", body: "Baseten is zero data retention by default. Configure training and inference in specific data residency zones and HIPAA compliant clusters." },
    ],
    steps: [
      { title: "Run evals on open-source models", body: "Evaluate the latest open frontier models to see which ones perform best on your task." },
      { title: "Start training with Loops", body: "Choose a base model, context length, and LoRA rank. Baseten provisions the trainer and sampler." },
      { title: "Deploy to production inference", body: "Deploy your trained model to a dedicated endpoint on the Baseten Inference Stack." },
    ],
    capabilities: [
      { title: "Loops", body: "Post-train open models through our training SDK, without provisioning or reserving GPUs. Run SFT or RL with your own data and training logic." },
      { title: "Training Jobs", body: "Run your own training code on managed GPUs, from single-node experiments to large, multi-node jobs. SSH workstation access is available to debug." },
      { title: "RL Rollouts", body: "Bring your existing trainer and we help you scale samplers across a global fleet, with delta weight syncs in a few seconds." },
      { title: "Train and deploy on one platform", body: "Deploy models trained with Loops directly to Dedicated Inference. The model that you train is the model that you serve." },
      { title: "Your Training. Your IP.", body: "You keep full ownership of your models, training scripts, data, and artifacts." },
      { title: "Enterprise Security", body: "Baseten is zero data retention by default. Configure training and inference in specific data residency zones and HIPAA compliant clusters." },
    ],
    cases: [
      {
        company: "Writer",
        quote: "Writer launched industry-specific LLMs for medicine and finance and increased tokens per second by 60%.",
        person: "Writer",
        href: "/resources/customers/writer",
        metrics: [{ value: "60%", label: "higher TPS" }],
      },
    ],
  },
  {
    slug: "sandboxes",
    nav: "Sandboxes",
    menu: "Give your agents a secure computer",
    homeBlurb: "Everything agents need to act fast, all on one platform.",
    title: "Infrastructure for the next billion agents",
    lede: "Stateful microVMs that resume in 25ms for agents to work in, with control over tools, network and state, right next to the models that power them.",
    cta: "Talk to us",
    sections: [
      {
        heading: "Everything agents need to do work.",
        body: "Perpetual compute, persistent state, secure networking, and elastic isolation for agent workloads.",
      },
    ],
    features: [
      { title: "Perpetual compute", body: "Give every agent an isolated computer to run code and tools. Pause when idle and resume with their environment intact." },
      { title: "Persistent and shareable state", body: "Share files and context across sandboxes with Agent Drive, or keep data in a volume attached to one sandbox." },
      { title: "Secure networking", body: "Control where agents connect and inject credentials into outbound requests without exposing secrets to the sandbox." },
      { title: "Event-driven automation", body: "React in real time to file and directory changes inside the sandbox." },
      { title: "Tool-call native", body: "A built-in MCP server in every sandbox gives agents instant access through remote tool calls." },
      { title: "RAM-speed filesystem", body: "Keep agent workflows moving with an in-memory root filesystem. Reads and writes happen at RAM speed." },
    ],
    steps: [
      { title: "Boot in milliseconds", body: "Provision a fresh, isolated microVM and connect under one second, so agents can start working immediately." },
      { title: "Suspend to zero", body: "After a few seconds of inactivity the sandbox snapshots CPU and RAM and stops charging for compute." },
      { title: "Resume in ~25ms", body: "Work picks up right where it left off. Processes keep running, packages stay installed, and files are where the agent left them." },
    ],
    capabilities: [
      { title: "Perpetual compute", body: "Give every agent an isolated computer to run code and tools. Pause when idle and resume with their environment intact." },
      { title: "Persistent and shareable state", body: "Share files and context across sandboxes with Agent Drive, or keep data in a volume attached to one sandbox." },
      { title: "Secure networking", body: "Control where agents connect and inject credentials into outbound requests without exposing secrets to the sandbox." },
      { title: "Event-driven automation", body: "React in real time to file and directory changes inside the sandbox." },
      { title: "Tool-call native", body: "A built-in MCP server in every sandbox gives agents instant access through remote tool calls." },
      { title: "RAM-speed filesystem", body: "Keep agent workflows moving with an in-memory root filesystem. Reads and writes happen at RAM speed." },
    ],
    cases: [
      {
        company: "OpenCode",
        quote: "How OpenCode powers the AI coding agent developers rely on every day.",
        person: "OpenCode",
        href: "/resources/customers/opencode",
        metrics: [{ value: "25ms", label: "resume" }],
      },
    ],
  },
  {
    slug: "grid",
    nav: "Grid",
    menu: "Control model access and cut AI spend",
    homeBlurb: "The control layer to govern model access, monitor usage, and route requests.",
    title: "Match the right model to every task",
    lede: "Grid is the enterprise control layer for coding spend, giving you one place to govern access, monitor usage, and route requests to cut cost per task by up to 50%.",
    cta: "Request access",
    sections: [
      {
        heading: "The enterprise control layer for internal coding.",
        body: "Gateway, intelligent routing, and guardrails let teams govern coding models without changing developer workflows.",
      },
    ],
    features: [
      { title: "Gateway", body: "Approve models, set budgets, and track usage across every model provider and team from a single gateway." },
      { title: "Intelligent routing", body: "Route every coding request to the most cost-efficient model that meets your quality requirements." },
      { title: "Guardrails", body: "Apply consistent safety policies across internal coding workloads to catch sensitive data exposure, prompt injection, and off-policy behavior." },
      { title: "Claude Code", body: "Connect Grid to Claude Code with a single command." },
      { title: "Codex", body: "Work where you want. Grid connects to Codex with one line of config." },
      { title: "OpenCode", body: "Connect to open source harnesses like OpenCode and more." },
    ],
    steps: [
      { title: "Configure and approve models", body: "Use Anthropic and OpenAI models directly or through Vertex AI and Bedrock, plus open models on Baseten." },
      { title: "Set budgets and usage limits", body: "Set budgets and see spend by team, by provider, or across your whole company." },
      { title: "Connect your harness in one command", body: "Developers connect the harness they already use. Grid supports Claude Code, Codex, OpenCode, Pi, and more." },
      { title: "Turn on intelligent routing", body: "Baseten Router picks the best-fit model at the lowest cost per task. Cut AI spend by up to 50% with minimal quality loss." },
    ],
    capabilities: [
      { title: "Gateway", body: "Approve models, set budgets, and track usage across every model provider and team from a single gateway." },
      { title: "Intelligent routing", body: "Route every coding request to the most cost-efficient model that meets your quality requirements." },
      { title: "Guardrails", body: "Apply consistent safety policies across internal coding workloads to catch sensitive data exposure, prompt injection, and off-policy behavior." },
      { title: "Claude Code", body: "Connect Grid to Claude Code with a single command." },
      { title: "Codex", body: "Work where you want. Grid connects to Codex with one line of config." },
      { title: "OpenCode", body: "Connect to open source harnesses like OpenCode and more." },
    ],
    cases: [
      {
        company: "Unblocked",
        quote: "How Unblocked shifted to multi-model intelligence for lower cost per task.",
        person: "Unblocked",
        href: "/resources/customers/how-unblocked-shifted-to-multi-model-intelligence-for-lower-cost-per-task",
        metrics: [{ value: "50%", label: "cost per task" }],
      },
    ],
  },
];

export function productBySlug(slug: string): ProductPage | undefined {
  return products.find((product) => product.slug === slug);
}
