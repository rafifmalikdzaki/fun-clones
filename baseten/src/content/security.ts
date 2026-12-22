export const securityFaqs = [
  {
    q: "Does Baseten retain model inputs or outputs?",
    a: "Baseten provides zero data retention for model inputs and outputs on synchronous inference, across Model APIs and Dedicated Inference. Async inference inputs are temporarily stored until processing completes, for up to 72 hours, then deleted; outputs are not stored.",
  },
  {
    q: "What gets logged if inference has zero data retention?",
    a: "Zero data retention applies to model inputs and outputs—not every operational record. Baseten retains inference metadata, such as response times, request sizes, and request volume, to support platform operations.",
  },
  {
    q: "Can we use SSO and role-based access controls?",
    a: "Yes. Baseten supports SSO and role-based access controls to help govern access to production AI systems.",
  },
  {
    q: "Can inference traffic stay on a private network?",
    a: "Baseten offers private connectivity and deployment options for workloads that require tighter network boundaries. Self-hosted inference runs the workload plane inside your VPC.",
  },
  {
    q: "Can we control where our workloads run?",
    a: "Yes. Dedicated deployments can be configured for regional requirements, including US or EU deployment.",
  },
  {
    q: "How does Baseten protect model weights and source code?",
    a: "Baseten uses encryption, access controls, and workload isolation to protect model artifacts and production deployments. Deleting a model automatically permanently deletes any cached weights.",
  },
  {
    q: "What is the difference between AI security and AI safety?",
    a: "Security protects the systems AI runs on: data, identities, networks, and deployments. Safety addresses how models and agents behave, including risky outputs, prompt injection, and actions outside policy. Baseten combines a secure serving foundation with work on model-behavior monitoring, agent-runtime controls, and open safety research.",
  },
  {
    q: "Is Goodfire safety monitoring available today?",
    a: "Baseten and Goodfire have announced a partnership to bring activation-based safety monitoring into inference for selected open models. The productized offering is in development, not generally available. Contact our team to discuss your use case and current availability.",
  },
  {
    q: "How does Baseten help constrain agent actions?",
    a: "Baseten supports running NVIDIA OpenShell inside its sandboxes through a template. OpenShell applies policy around credentials, file access, and outbound networking outside the agent’s own code. Talk to our team about the runtime controls and availability for your workload.",
  },
  {
    q: "Where can our security team find documentation or request a review?",
    a: "Visit the Baseten Trust Center to view public materials and request access to security documentation, including our SOC 2 report, penetration-test report, and data-retention policy. Access to restricted documents requires approval and an NDA.",
  },
];
