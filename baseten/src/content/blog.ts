export type BlogCategory =
  | "security"
  | "ml-models"
  | "news"
  | "model-performance"
  | "ai-engineering"
  | "product"
  | "community"
  | "infrastructure"
  | "foundations"
  | "research";

export type BlogPost = {
  slug: string;
  title: string;
  category: BlogCategory;
  authors: string;
  dek: string;
  body: string[];
};

export const blogCategories: { id: BlogCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "news", label: "News" },
  { id: "security", label: "Security" },
  { id: "ml-models", label: "AI models" },
  { id: "model-performance", label: "Model performance" },
  { id: "ai-engineering", label: "AI engineering" },
  { id: "product", label: "Product" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "foundations", label: "Foundations" },
  { id: "research", label: "Research" },
  { id: "community", label: "Community" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "announcing-our-series-g",
    title: "Announcing our Series G",
    category: "news",
    authors: "Tuhin Srivastava",
    dek: "$3B to help companies build durable intelligence",
    body: [
      "Baseten raised a Series G to keep investing in inference, training, and execution for companies running AI in production.",
      "The platform continues to serve custom models, Model APIs, training jobs, sandboxes, and Grid from one stack.",
    ],
  },
  {
    slug: "how-we-secure-100-clusters-across-20-clouds",
    title: "How we secure 100+ clusters across 20+ clouds",
    category: "security",
    authors: "Stephen Day, Hao Wu",
    dek: "Consistent controls across a multi-cloud inference fleet.",
    body: [
      "Production inference runs across many clusters and clouds. Security has to be the same on every one of them.",
      "This post covers isolation, monitoring, and the operational work required to keep customer workloads contained.",
    ],
  },
  {
    slug: "nibbling-open-source-post-training-of-inkling-2-small",
    title: "Nibbling: Open-source post-training of Inkling 2 Small",
    category: "ml-models",
    authors: "Harry Partridge, Charles O'Neill, Paras Stefanopoulos, Yuhang Yang, Ali Taha",
    dek: "An open post-training recipe for a compact model.",
    body: [
      "Nibbling is an open-source post-training effort on Inkling 2 Small.",
      "The write-up covers data, training setup, and the evaluation used to judge the result.",
    ],
  },
  {
    slug: "audited-zero-data-retention-for-inference",
    title: "Audited zero data retention for inference",
    category: "security",
    authors: "Kabir Sikand, Amir Haghighat",
    dek: "How zero data retention is implemented and checked.",
    body: [
      "Synchronous inference on Model APIs and Dedicated Inference does not retain inputs or outputs by default.",
      "This post explains the audit work behind that commitment and what operational metadata is still kept.",
    ],
  },
  {
    slug: "how-we-use-agent-swarms-to-find-vulnerabilities",
    title: "How we use agent swarms to find vulnerabilities",
    category: "security",
    authors: "Kapil Yedidi, Anton Mityagin",
    dek: "Agentic red teaming as part of the security program.",
    body: [
      "Agent swarms help the security team search for issues faster than a purely manual review.",
      "Findings still go through human triage before they become patches or disclosures.",
    ],
  },
  {
    slug: "how-we-built-security-observability-across-100-clusters",
    title: "How we built security observability across 100+ clusters",
    category: "security",
    authors: "Animesh Dwivedi",
    dek: "Detection that has to work on every cluster.",
    body: [
      "Security observability needs a consistent view of identity, network, and workload events.",
      "This post describes how that telemetry is collected and used across the fleet.",
    ],
  },
  {
    slug: "let-go-of-long-lived-api-keys-with-workload-identity-federation",
    title: "Let go of long-lived API keys with workload identity federation",
    category: "security",
    authors: "Nic Slattery, Chloe Florit",
    dek: "Short-lived credentials for production workloads.",
    body: [
      "Long-lived API keys are a standing risk. Workload identity federation lets jobs assume short-lived credentials instead.",
      "The post covers how teams can adopt that pattern with Baseten.",
    ],
  },
  {
    slug: "api-key-best-practices-in-the-age-of-llmjacking",
    title: "API key best practices in the age of LLMjacking",
    category: "security",
    authors: "Matt Howard, Nic Slattery",
    dek: "How to keep model API keys from becoming stolen compute.",
    body: [
      "Stolen inference keys can be used to run expensive traffic on someone else's account.",
      "This post lists the controls that reduce that risk: scoped keys, rotation, and usage alerts.",
    ],
  },
  {
    slug: "run-kimi-k31-pro-with-inline-safety-monitoring",
    title: "Run Kimi K3.1 Pro with inline safety monitoring",
    category: "security",
    authors: "Sai Maddali",
    dek: "Safety signals served next to a frontier model.",
    body: [
      "Inline monitoring can surface risky model behavior while a request is still in flight.",
      "This post describes the current preview for Kimi K3.1 Pro.",
    ],
  },
  {
    slug: "least-privilege-access-for-inference-workloads",
    title: "Least-privilege access for inference workloads",
    category: "security",
    authors: "Daniel Leef, Matt Howard, Rachel Rapp",
    dek: "Give each workload only the access it needs.",
    body: [
      "Inference jobs should not inherit broad cloud credentials.",
      "Least-privilege access keeps a compromised replica from becoming a wider incident.",
    ],
  },
  {
    slug: "how-we-built-multi-cloud-capacity-management",
    title: "How we built Multi-cloud Capacity Management (MCM)",
    category: "infrastructure",
    authors: "William Lau, Colin McGrath, Phil Howes, Rachel Rapp",
    dek: "Pooling GPU supply across clouds so production inference stays up.",
    body: [
      "Single-cloud capacity is not enough for bursty production inference.",
      "MCM pools capacity across providers, fails over to warm standby, and keeps region preferences intact.",
    ],
  },
  {
    slug: "the-building-blocks-of-the-open-frontier",
    title: "The building blocks of the open frontier",
    category: "news",
    authors: "Baseten",
    dek: "Grid, Sandboxes, and Loops as the current platform surface.",
    body: [
      "The open frontier is built from inference, execution, and training that teams can own.",
      "This post introduces Grid, Sandboxes, and Loops as the newest pieces of that stack.",
    ],
  },
];

export function postBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function postsByCategory(category: string): BlogPost[] {
  if (category === "all") return blogPosts;
  return blogPosts.filter((post) => post.category === category);
}
