export type TalkVariant = {
  slug: string;
  title: string;
  lede: string;
};

export const talkVariants: TalkVariant[] = [
  { slug: "", title: "We love AI, but it’s nice to talk to a human", lede: "Build your product or internal coding agents with the most performant infrastructure available, powered by the Baseten Inference Stack." },
  { slug: "request-access", title: "Request access", lede: "Tell us about the workload you want to run and we will follow up." },
  { slug: "increase-rate-limits", title: "Increase rate limits", lede: "Ask for higher Model API or Dedicated Inference limits." },
  { slug: "startup-program", title: "Startup program", lede: "Apply for startup credits and engineering support." },
  { slug: "partner", title: "Partner with Baseten", lede: "Talk with us about integrations, distribution, and joint customers." },
  { slug: "swag", title: "Request swag", lede: "Tell us where to send Baseten swag." },
  { slug: "deprecation-inquiry", title: "Deprecation inquiry", lede: "Ask about a model retirement and the migration path." },
  { slug: "enterprise-pricing", title: "Enterprise pricing", lede: "Work with us on capacity, custom pricing, regions, and support." },
  { slug: "loops-signup", title: "Loops signup", lede: "Get access to Loops, the managed training SDK." },
  { slug: "healthcare", title: "Healthcare", lede: "Talk through HIPAA, residency, and clinical inference requirements." },
  { slug: "transcription-and-diarization", title: "Transcription and diarization", lede: "Discuss ASR, diarization, and streaming transcription workloads." },
  { slug: "coding-agents", title: "Coding agents", lede: "Plan inference and Grid for internal or product coding agents." },
  { slug: "mars-flash-promo", title: "MARS Flash promo", lede: "Ask about the MARS Flash text-to-speech offer." },
  { slug: "baseten-training", title: "Baseten Training", lede: "Talk with us about Training Jobs, Loops, and RL rollouts." },
  { slug: "rime-mist-v3", title: "Rime Mist v3", lede: "Ask about serving Rime Mist v3 on Baseten." },
  { slug: "research-support", title: "Research support", lede: "Request applied research help for a custom model." },
  { slug: "model-labs-applications", title: "Model labs applications", lede: "Apply to serve and distribute a lab model on Baseten." },
  { slug: "infer-this-show-credits", title: "Infer This show credits", lede: "Follow up about Infer This show credits." },
  { slug: "credit-referral", title: "Credit referral", lede: "Refer a team and ask about credits." },
  { slug: "inception-mercury-2", title: "Inception Mercury 2", lede: "Ask about Mercury 2 access and serving." },
  { slug: "request-access-grid", title: "Request access to Grid", lede: "Tell us about internal coding spend and the harnesses your developers use." },
  { slug: "join-the-waitlist-upcoming-product-launches", title: "Join the waitlist", lede: "Get notified about upcoming product launches." },
  { slug: "openai", title: "OpenAI-compatible APIs", lede: "Talk through migrating OpenAI-compatible traffic to Baseten." },
  { slug: "realtime-voice-private-preview", title: "Realtime voice private preview", lede: "Request access to the realtime voice preview." },
  { slug: "baselabs", title: "Base Labs", lede: "Talk with Base Labs about research collaboration." },
  { slug: "safety-monitoring-kimi-k31-pro", title: "Safety monitoring for Kimi K3.1 Pro", lede: "Ask about inline safety monitoring for Kimi K3.1 Pro." },
  { slug: "qconai", title: "QCon AI", lede: "Follow up from QCon AI." },
];

export function talkBySlug(slug: string | undefined): TalkVariant {
  const key = slug ?? "";
  return talkVariants.find((variant) => variant.slug === key) ?? talkVariants[0];
}
