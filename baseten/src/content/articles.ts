export type Article = {
  slug: string;
  title: string;
  category: string;
  author: string;
  dek: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "best-llms-for-coding",
    title: "11 best LLMs for coding, compared on benchmark scores and serving cost",
    category: "AI models",
    author: "The Baseten Team",
    dek: "A practical comparison of coding models by quality and the cost of serving them.",
    body: [
      "Coding agents need models that stay accurate under tool use and stay cheap enough to run all day.",
      "This guide compares current open models on published coding benchmarks and on the serving cost of putting them in production.",
    ],
  },
  {
    slug: "what-is-a-sandbox-and-how-do-agents-use-it",
    title: "What is a sandbox and how do agents use it?",
    category: "Product",
    author: "Chloe Florit",
    dek: "Sandboxes give agents an isolated computer that can pause and resume.",
    body: [
      "A sandbox is a stateful environment where an agent can run code, keep files, and call tools.",
      "Agents use sandboxes so execution stays isolated from the rest of the system while state survives across turns.",
    ],
  },
  {
    slug: "ai-inference-explained",
    title: "AI inference explained: The hidden process behind every prediction",
    category: "Foundations",
    author: "Madison Kanna",
    dek: "What AI inference is, how the inference process works, and why it's challenging to build well.",
    body: [
      "Training teaches a model. Inference is when that trained model answers a new request.",
      "Production inference has to be fast, reliable, and cost-efficient at the same time. Those goals often conflict.",
      "Measure latency, throughput, and cost. Time to first token, tokens per second, and hardware choice all matter.",
    ],
  },
  {
    slug: "ai-gateways-production-inference",
    title: "The two AI gateway patterns in production inference",
    category: "AI engineering",
    author: "Amit Gambhir",
    dek: "How gateways sit in front of models for access, routing, and spend.",
    body: [
      "A gateway is the control point between an application and the models it calls.",
      "Teams use gateways either as a shared proxy for many apps, or as a coding-spend control plane for internal agents.",
    ],
  },
  {
    slug: "a-guide-to-llm-post-training",
    title: "A guide to LLM post-training",
    category: "Foundations",
    author: "Chloe Florit",
    dek: "How SFT and RL change a base model after pretraining.",
    body: [
      "Post-training adapts a base model to a task, a style, or a set of tools.",
      "Supervised fine-tuning and reinforcement learning are the two common paths. The right choice depends on the signal you have.",
    ],
  },
  {
    slug: "nvidia-b300-vs-gb300",
    title: "NVIDIA B300 vs. GB300 explained",
    category: "Infrastructure",
    author: "Chloe Florit",
    dek: "How the two Blackwell Ultra SKUs differ for inference.",
    body: [
      "B300 and GB300 both target large-model inference, but they are not the same machine.",
      "Memory, interconnect, and host CPU pairing change which workloads each SKU serves well.",
    ],
  },
  {
    slug: "how-to-evaluate-open-source-models-for-coding-use-cases",
    title: "How to evaluate open-source models for coding use cases",
    category: "AI engineering",
    author: "Amit Gambhir",
    dek: "A method for judging coding models on your own tasks.",
    body: [
      "Public leaderboards are a starting point. Production coding quality shows up on your repository, tools, and latency budget.",
      "Evaluate models on real prompts, measure cost per successful task, and keep a harness that can swap models without rewriting the product.",
    ],
  },
];

export function articleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
