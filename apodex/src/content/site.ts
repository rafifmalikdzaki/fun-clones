/**
 * All page content for the Apodex Flash clone, typed and kept separate from
 * the components that render it. Benchmark numbers, copy, FAQ answers, and
 * TRACES capability descriptions follow the public page at
 * https://www.apodex.com/flash (captured January 2027, FAQ answers extracted
 * by expanding each accordion on the live site). All links are local
 * placeholders.
 */

export interface NavColumn {
  heading: string;
  links: { label: string; external?: boolean }[];
}

export interface NavItem {
  label: string;
  columns?: NavColumn[];
}

export const nav: NavItem[] = [
  {
    label: "Solutions",
    columns: [
      {
        heading: "Products",
        links: [
          { label: "Apodex Flash" },
          { label: "Apodex TRACES" },
          { label: "Apodex AI" },
          { label: "Download" },
        ],
      },
      {
        heading: "Developer",
        links: [
          { label: "Github", external: true },
          { label: "HuggingFace", external: true },
          { label: "Apodex API" },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "Blog" },
          { label: "Founder's Note" },
          { label: "TRACES" },
          { label: "Technical Report 1.1" },
          { label: "Technical Report" },
          { label: "Prediction" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    columns: [
      {
        heading: "Learn",
        links: [
          { label: "Blog" },
          { label: "Founder's Note" },
          { label: "TRACES" },
          { label: "Technical Report 1.1" },
          { label: "Technical Report" },
        ],
      },
    ],
  },
  {
    label: "Pricing",
    columns: [
      {
        heading: "Pricing",
        links: [{ label: "App Pricing" }, { label: "API Pricing" }],
      },
    ],
  },
];

export const hero = {
  headline: ["Built in Silicon Valley.", "Built for Discovery."],
  subhead: "Scientific reasoning. Experimental verification.",
  body: "A foundation model built from scratch to support complex scientific and technical research, combining mathematical reasoning, coding, tool use and evidence verification.",
  primaryCta: "Try Apodex Flash 1.0",
  secondaryCta: "API Documentation",
};

export const intro = {
  heading: "Built for science from day one",
  paragraphs: [
    "Scientific discovery begins with a question.",
    "It advances through hypotheses, experimentation and evidence.",
    "We built Apodex Flash 1.0 around this process, integrating scientific knowledge, research methodologies and experimental practice into every stage of training, from pre-training through mid-training and post-training.",
    "To make this possible, we built millions of executable research environments across four scientific disciplines.",
  ],
  closingParagraph:
    "Within these environments, Flash could run analyses, evaluate results against predefined criteria and explore alternative approaches when tests failed.",
  disciplines: ["Life Sciences", "Physics", "Earth Science", "Mathematics"],
  stats: [
    { value: "200B", label: "Total parameters" },
    { value: "~7B", label: "Active parameters per token" },
    { value: "Millions", label: "Executable research environments" },
  ],
};

export type ModelKey = "apodex" | "deepseek" | "amazon" | "mistral";

export interface Bar {
  model: ModelKey;
  name: string;
  value: number;
  display: string;
}

export interface Chart {
  id: string;
  title: string;
  bars: Bar[];
}

export interface ChartRow {
  charts: Chart[];
  note: string;
}

const ds = (name: string, value: number, display: string): Bar => ({
  model: "deepseek",
  name,
  value,
  display,
});

export const chartIntro = {
  heading: "Fewer parameters. Competitive performance.",
  body: "With less than half the total parameters of DeepSeek V4.1 Flash (1017 Max), Apodex Flash 1.0 demonstrated competitive performance in preliminary evaluations by Artificial Analysis.",
};

export const chartRows: ChartRow[] = [
  {
    charts: [
      {
        id: "frontierphysics",
        title: "FrontierPhysics",
        bars: [
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 4.0, display: "4.00%" },
          ds("DeepSeek V4.1 Flash (1214 Max)", 3.1, "3.10%"),
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 2.85, display: "2.85%" },
          ds("DeepSeek V4.1 Flash (1214 High)", 2.62, "2.62%"),
          { model: "amazon", name: "Amazon Ergo", value: 1.38, display: "1.38%" },
          ds("DeepSeek V4.1 Flash (1017 Max)", 1.13, "1.13%"),
        ],
      },
    ],
    note: "Apodex Flash 1.0 scored 4.00% on FrontierPhysics, the highest score among the six configurations Apodex compared using preliminary results from Artificial Analysis. DeepSeek V4.1 Flash (1214 Max) ranked second at 3.10%, while DeepSeek V4.1 Flash (1017 Max) scored 1.13%.",
  },
  {
    charts: [
      {
        id: "terminal-bench",
        title: "Terminal-Bench 4.1",
        bars: [
          ds("DeepSeek V4.1 Flash (1214 Max)", 55.56, "55.56%"),
          ds("DeepSeek V4.1 Flash (1214 High)", 54.55, "54.55%"),
          { model: "amazon", name: "Amazon Ergo", value: 50.0, display: "50.00%" },
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 43.0, display: "43.00%" },
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 33.84, display: "33.84%" },
          ds("DeepSeek V4.1 Flash (1017 Max)", 32.32, "32.32%"),
        ],
      },
      {
        id: "terminal-bench-science",
        title: "Terminal-Bench-Science 0.1",
        bars: [
          ds("DeepSeek V4.1 Flash (1214 Max)", 41.43, "41.43%"),
          ds("DeepSeek V4.1 Flash (1214 High)", 34.29, "34.29%"),
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 24.0, display: "24.00%" },
          { model: "amazon", name: "Amazon Ergo", value: 20.48, display: "20.48%" },
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 19.05, display: "19.05%" },
          ds("DeepSeek V4.1 Flash (1017 Max)", 13.81, "13.81%"),
        ],
      },
    ],
    note: "Apodex Flash 1.0 outperformed DeepSeek V4.1 Flash (1017 Max) by more than 10 percentage points on both Terminal-Bench 4.1 and Terminal-Bench-Science 0.1, scoring 43.00% versus 32.32% and 24.00% versus 13.81%, respectively.",
  },
  {
    charts: [
      {
        id: "automationbench",
        title: "AutomationBench",
        bars: [
          ds("DeepSeek V4.1 Flash (1214 Max)", 75.77, "75.77%"),
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 75.2, display: "75.20%" },
          ds("DeepSeek V4.1 Flash (1214 High)", 74.36, "74.36%"),
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 74.0, display: "74.00%" },
          ds("DeepSeek V4.1 Flash (1017 Max)", 73.46, "73.46%"),
          { model: "amazon", name: "Amazon Ergo", value: 70.08, display: "70.08%" },
        ],
      },
      {
        id: "frontiercode",
        title: "FrontierCode 2.0",
        bars: [
          { model: "amazon", name: "Amazon Ergo", value: 28.75, display: "28.75%" },
          ds("DeepSeek V4.1 Flash (1214 Max)", 28.4, "28.40%"),
          ds("DeepSeek V4.1 Flash (1017 Max)", 28.24, "28.24%"),
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 28.16, display: "28.16%" },
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 27.0, display: "27.00%" },
          ds("DeepSeek V4.1 Flash (1214 High)", 26.89, "26.89%"),
        ],
      },
    ],
    note: "On AutomationBench and FrontierCode 2.0, Apodex Flash 1.0 scored within two percentage points of DeepSeek V4.1 Flash (1214 Max).",
  },
  {
    charts: [
      {
        id: "aa-index",
        title: "AA Index",
        bars: [
          ds("DeepSeek V4.1 Flash (1214 Max)", 39.57, "39.57"),
          ds("DeepSeek V4.1 Flash (1214 High)", 37.43, "37.43"),
          { model: "amazon", name: "Amazon Ergo", value: 35.07, display: "35.07" },
          { model: "mistral", name: "Mistral 5 Nano (Max)", value: 33.52, display: "33.52" },
          ds("DeepSeek V4.1 Flash (1017 Max)", 31.37, "31.37"),
          { model: "apodex", name: "Apodex Flash 1.0 (pre-RL)", value: 31.0, display: "31.00" },
        ],
      },
    ],
    note: "On the Artificial Analysis Intelligence Index, Apodex Flash 1.0 achieved a score of 31, comparable to the 31.37 recorded by DeepSeek V4.1 Flash (1017 Max).",
  },
];

export const compareTable = {
  columns: [
    "Model configuration",
    "Parameters (total / active)",
    "FrontierPhysics",
    "Terminal-Bench 4.1",
    "Terminal-Bench-Science 0.1",
    "AutomationBench",
    "FrontierCode 2.0",
    "AA Index",
  ],
  rows: [
    ["Apodex Flash 1.0 (pre-RL)", "200B / A7B", "4.00%", "43.00%", "24.00%", "74.00%", "27.00%", "31.00"],
    ["Amazon Ergo", "1.1T / A55B", "1.38%", "50.00%", "20.48%", "70.08%", "28.75%", "35.07"],
    ["DeepSeek V4.1 Flash (1017 Max)", "552B / A16B", "1.13%", "32.32%", "13.81%", "73.46%", "28.24%", "31.37"],
    ["DeepSeek V4.1 Flash (1214 High)", "552B / A16B", "2.62%", "54.55%", "34.29%", "74.36%", "26.89%", "37.43"],
    ["DeepSeek V4.1 Flash (1214 Max)", "552B / A16B", "3.10%", "55.56%", "41.43%", "75.77%", "28.40%", "39.57"],
    ["Mistral 5 Nano (Max)", "95B / A7B", "2.85%", "33.84%", "19.05%", "75.20%", "28.16%", "33.52"],
  ],
  highlightRow: 0,
  footnote:
    "These scores provide a baseline for measuring what reinforcement learning adds to the released model. Apodex plans to publish full results and methods in a technical report.",
};

export const specs = {
  heading: "Apodex Flash 1.0 Model Specifications",
  rows: [
    { label: "Model", value: "Flash", isModel: true },
    { label: "Architecture", value: "Mixture-of-Experts (MoE)" },
    { label: "Total parameters", value: "Approximately 200 billion" },
    { label: "Active parameters per token", value: "Approximately 7 billion" },
    { label: "Research environments", value: "Millions of executable research environments" },
    { label: "Access", value: "Apodex API" },
  ],
};

export const pricing = {
  heading: "Pricing and Availability",
  body: "Apodex Flash 1.0 is available in supported regions at flat token rates around the clock, with no peak-hour surcharges.",
  rates: [
    { value: "$0.15", label: "per million uncached input tokens" },
    { value: "$0.003", label: "per million cached input tokens" },
    { value: "$0.60", label: "per million output tokens" },
  ],
  footnote:
    "These prices match DeepSeek's published API rates for DeepSeek V4.1 Flash during off-peak hours as of December 29, 2026.",
};

export const evidence = {
  heading: "Research Evidence and Transparency",
  body: "Apodex plans to publish Flash's technical report, comprehensive evaluation results and methodology in January 2027 for review by the scientific and AI research communities.",
};

export const features = {
  heading: "A research assistant for scientists",
  body: "From reviewing the literature to verifying findings, Apodex Flash 1.0 supports researchers throughout the scientific process.",
  cards: [
    {
      title: "Literature analysis",
      body: "Examine scientific publications, trace claims to original sources and evaluate supporting evidence.",
    },
    {
      title: "Hypothesis exploration",
      body: "Explore alternative explanations and identify ways to test them.",
    },
    {
      title: "Experimental design",
      body: "Develop experimental protocols and identify appropriate controls.",
    },
    {
      title: "Scientific computing",
      body: "Interpret equations, write analytical code, process data and test results.",
    },
    {
      title: "Research verification",
      body: "Examine assumptions, identify potential errors and refine conclusions based on evidence.",
    },
  ],
};

export const reproduce = {
  heading: "When a published result is hard to reproduce",
  paragraphs: [
    "You have the paper, the data and the code. Yet your results look different.",
    "Ask Flash 1.0 to trace an equation in the paper to the code that implements it, rerun the calculation and identify where the results diverge. Your team can then evaluate the discrepancy and decide what to investigate next.",
  ],
};

export type CapabilityIcon = "tools" | "repair" | "alternatives" | "coherence" | "evidence" | "scope";

export interface TracesCapability {
  glyph: string;
  name: string;
  description: string;
  icon: CapabilityIcon;
}

export const traces = {
  heading: "Discovery begins with verification.",
  body: "Apodex's approach is informed by TRACES, our framework for evaluating how AI conducts research and reaches conclusions.",
  eyebrow: "The world's first benchmark for discoverative AI",
  cardBody:
    "Apodex TRACES evaluates foundation models and agentic harnesses across six capabilities essential for AI-driven discovery.",
  actionsNote:
    "We focus not only on the answers AI produces, but also on how it investigates questions and evaluates evidence.",
  cta: "Explore TRACES",
  capabilities: [
    {
      glyph: "T",
      name: "Tools",
      description: "Selecting, calling and correctly interpreting external tools.",
      icon: "tools",
    },
    {
      glyph: "R",
      name: "Repair",
      description: "Locating and correcting its own errors once feedback arrives.",
      icon: "repair",
    },
    {
      glyph: "A",
      name: "Alternatives",
      description: "Laying out competing hypotheses and keeping or discarding them as evidence accumulates.",
      icon: "alternatives",
    },
    {
      glyph: "C",
      name: "Coherence",
      description: "Holding state, constraints and logic intact across a long chain of work.",
      icon: "coherence",
    },
    {
      glyph: "E",
      name: "Evidence",
      description: "Grounding every conclusion in observation, data, experiment or citation.",
      icon: "evidence",
    },
    {
      glyph: "S",
      name: "Scope",
      description: "Stating the conditions under which a conclusion holds, and where it does not apply.",
      icon: "scope",
    },
  ] as TracesCapability[],
};

export const about = {
  heading: "AI for discoveries that matter.",
  paragraphs: [
    "Apodex builds foundation models for scientific discovery. Our mission is to help scientists, researchers, developers and engineering teams turn open questions into testable hypotheses, structured investigations and findings they can inspect and verify.",
  ],
  cta: "About Apodex",
};

export const availability = {
  eyebrow: "Model Availability",
  heading: "Start building with Apodex Flash 1.0",
  body: "Apodex Flash 1.0 is available through the Apodex API in supported regions beginning January 1, 2027. Explore our API documentation, pricing and usage terms to get started.",
  ctas: ["Get Started", "API Documentation", "View Pricing"],
};

export interface FaqGroup {
  category: string;
  questions: { q: string; a: string }[];
}

export const faqs: FaqGroup[] = [
  {
    category: "Overview & Products",
    questions: [
      {
        q: "What is Apodex Flash 1.0?",
        a: "Apodex Flash 1.0 is a 200-billion-parameter Mixture-of-Experts (MoE) foundation model trained from scratch by Apodex for scientific discovery and complex reasoning. It activates approximately 7 billion parameters per token during decoding, built for literature review, hypothesis testing, coding and debugging, data analysis, and multi-step agentic workflows.",
      },
      {
        q: "What are the context window, output limit, and supported modality?",
        a: "• Context window: 1M tokens (1,048,576 tokens)\n• Max output: 256K tokens (262,144 tokens) per request\n• Modality: Apodex Flash 1.0 is a text-based reasoning model. On the Apodex API, built-in tools (read_image, web_search, and web_fetch) are available for image-assisted and web-connected workflows.",
      },
      {
        q: "How can I access Apodex Flash 1.0?",
        a: "Starting January 1, 2027, Apodex Flash 1.0 is available in supported regions across Apodex products:\n• Apodex API Platform (platform.apodex.ai): Pay-as-you-go API access for developers and enterprises.\n• Apodex App (www.apodex.ai, Web, iOS, and Android): Interactive workspace with built-in verifiable execution.\n• Apodex Code: A lightweight local terminal coding assistant (CLI) that connects directly using your Apodex API key.",
      },
    ],
  },
  {
    category: "API, Accounts & Migration",
    questions: [
      {
        q: "What API model ID, protocols, and developer tools are supported?",
        a: "• Model ID: apodex-flash-1.0 (endpoint: api.apodex.ai)\n• OpenAI-compatible endpoints: /v1/chat/completions and /v1/responses\n• Anthropic-compatible endpoint: /v1/messages\n\nThis supports drop-in integration with OpenAI/Anthropic SDKs and coding agents such as Claude Code and Codex, along with built-in API tools (web_search, web_fetch, and read_image).",
      },
      {
        q: "Are the Apodex App and Apodex API billed together?",
        a: "You sign in to the Apodex App, the API Platform, and Apodex Code with a single Apodex account. However, Apodex App plans/credits and Apodex API pay-as-you-go balances are billed and managed separately.",
      },
      {
        q: "What happens to existing Apodex 1.1 / 1.1 Mini API users?",
        a: "Effective January 1, 2027, legacy apodex-1.1 and apodex-1.1-mini models are retired. Existing API calls using those model IDs are automatically routed to apodex-flash-1.0 at the new Apodex Flash 1.0 pricing so existing integrations continue without interruption.",
      },
    ],
  },
  {
    category: "Pricing, Caching & Rate Limits",
    questions: [
      {
        q: "How is the Apodex Flash 1.0 API priced?",
        a: "DeepSeek’s off-peak rates are our standard rates—24/7, with no peak-hour surcharges, ever:\n• Uncached Input: $0.15 per 1M tokens\n• Cached Input: $0.003 per 1M tokens (automatic prefix caching, 1/50 of input price)\n• Output: $0.60 per 1M tokens\n\nPricing is flat across the entire 1M context window, with no long-context multipliers or tiered surcharges. (Comparison based on DeepSeek’s published API rates for DeepSeek V4.1 Flash during off-peak hours as of December 29, 2026.)",
      },
      {
        q: "How does prompt caching work?",
        a: "Prompt caching works automatically via prefix matching—no special headers or manual cache management are required. Repeated prompt prefixes (such as system prompts, codebases, or multi-turn agent histories) are automatically billed at the cached input rate ($0.003 / 1M tokens).",
      },
      {
        q: "How do billing, spending controls, and rate limits work?",
        a: "The Apodex API uses prepaid pay-as-you-go billing. You can top up your balance and configure per-API-key spending caps directly in the console at platform.apodex.ai. Rate limits (concurrency and TPM) scale by account tier; teams needing higher concurrency or dedicated capacity can contact support@apodex.com.",
      },
    ],
  },
  {
    category: "Deployment, Availability & Compliance",
    questions: [
      {
        q: "Are model weights open-source or available for self-hosting?",
        a: "Apodex Flash 1.0 is a proprietary model offered via Apodex’s hosted cloud API and applications. Model weights are not available for download, and standard on-premise deployment is not offered at launch. Enterprise customers with dedicated compliance or custom deployment requirements may contact our team for individual evaluation.",
      },
      {
        q: "Which countries and regions are supported?",
        a: "Apodex Flash 1.0 is available in 190 supported countries and regions. Service is currently not available in the European Economic Area (EEA), Mainland China, and certain restricted jurisdictions. See the full list at www.apodex.com/supported-regions.",
      },
      {
        q: "How does Apodex handle data privacy, security, and legal compliance?",
        a: "• Security & Subprocessors: Visit our Trust Center at trust.apodex.com.\n• Data Handling & Legal Terms: Data handling, usage terms, and commercial obligations are governed by our Consumer Terms of Service, Commercial Terms of Service, Privacy Policy, Acceptable Use Policy, and Data Processing Addendum (DPA) at www.apodex.com/policies (Last updated: January 1, 2027).\n• Healthcare / Regulated Data: Apodex does not currently offer a healthcare-specific edition or HIPAA Business Associate Agreements (BAA). Please do not submit Protected Health Information (PHI).",
      },
      {
        q: "How can I contact Apodex?",
        a: "• Support, Enterprise & Higher Rate Limits: support@apodex.com\n• Media & Press: press@apodex.com",
      },
    ],
  },
];

export const preFooter = {
  tagline: ["Built in Silicon Valley.", "Built for Discovery."],
  cta: "Access Flash",
};

export const footer = {
  tagline: "The Discoverative Intelligence",
  brandLinks: ["About Us", "Contact Us"],
  columns: [
    {
      heading: "Solutions",
      links: [
        { label: "Flash" },
        { label: "TRACES", external: true },
        { label: "Lab", external: true },
        { label: "Apodex AI", external: true },
        { label: "Apodex API", external: true },
        { label: "Github", external: true },
        { label: "HuggingFace", external: true },
      ],
    },
    {
      heading: "Models",
      links: [{ label: "Deep Research" }, { label: "Deep Solve" }, { label: "Deep Discover" }],
    },
    {
      heading: "Community",
      links: [
        { label: "Discord", external: true },
        { label: "X.com", external: true },
      ],
    },
    {
      heading: "Terms & Policies",
      links: [{ label: "Privacy Policy" }, { label: "Other Policies" }],
    },
  ],
  copyright: "© 2026 Apodex. All rights reserved.",
  socials: ["X", "LinkedIn", "Discord", "Github"],
};
