export type LegalPage = {
  slug: "privacy-policy" | "terms-and-conditions" | "service-level-agreement";
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "Learning clone summary of the public Baseten privacy policy.",
    sections: [
      { heading: "What this page covers", body: "This clone page summarizes the public privacy topics on baseten.co. It is not the live policy and does not collect personal data." },
      { heading: "Information", body: "The live policy describes account, usage, device, and support information, plus how that information is used to operate the service." },
      { heading: "Inference data", body: "Synchronous inference inputs and outputs are described as zero-retention by default. Operational metadata such as latency and request size may still be kept." },
      { heading: "Contact", body: "For the current policy, use the live Baseten privacy page. This clone form never sends data to Baseten." },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    updated: "Learning clone summary of the public Baseten terms.",
    sections: [
      { heading: "What this page covers", body: "This clone page summarizes the public terms topics. It is not a contract and does not create an account." },
      { heading: "Use of the service", body: "The live terms cover acceptable use, accounts, fees, intellectual property, and limits on liability." },
      { heading: "Customer content", body: "Customers keep rights in their models, data, and outputs, subject to the live terms and any order form." },
      { heading: "Contact", body: "Read the current terms on baseten.co before relying on them." },
    ],
  },
  {
    slug: "service-level-agreement",
    title: "Service Level Agreement",
    updated: "Learning clone summary of the public Baseten SLA.",
    sections: [
      { heading: "What this page covers", body: "This clone page summarizes the public SLA topics. Credits, if any, are defined only by the live agreement." },
      { heading: "Availability", body: "The live SLA describes uptime commitments for covered services and how downtime is measured." },
      { heading: "Exclusions", body: "Scheduled maintenance, customer-caused issues, and factors outside Baseten's control are typically excluded." },
      { heading: "Contact", body: "Read the current SLA on baseten.co for the binding language." },
    ],
  },
];

export function legalBySlug(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
