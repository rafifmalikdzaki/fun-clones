export type Role = {
  title: string;
  team: string;
  group: string;
  locations: string;
};

export const careerGroups = [
  "Engineering",
  "Research",
  "Sales",
  "Marketing",
  "Security",
  "Talent",
  "Solutions Architecture",
  "Data and Analytics",
  "Design",
  "People",
  "Finance",
  "Compute",
  "G&A",
  "Product",
  "Legal",
  "Revenue Operations",
] as const;

export const roles: Role[] = [
  { group: "Engineering", title: "Software Engineer - Dedicated Inference", team: "Dedicated Inference", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Forward Deployed Engineer", team: "FDE Generalists", locations: "San Francisco, Remote, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Site Reliability Engineer", team: "SRE", locations: "San Francisco, Remote, Toronto, New York, Montreal" },
  { group: "Engineering", title: "Software Engineer - Infrastructure", team: "Infrastructure", locations: "San Francisco, Remote, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Software Engineer - GPU Kernels", team: "Kernels", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Software Engineer - Training Infrastructure", team: "Training Platform", locations: "San Francisco, New York" },
  { group: "Engineering", title: "Software Engineer - Training Product", team: "Training Platform", locations: "San Francisco, New York" },
  { group: "Engineering", title: "Software Engineer - Model Performance Systems", team: "Inference", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Software Engineer - GPU Networking & Distributed Systems", team: "GPU", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Software Engineer - Voice AI (Inference Runtime)", team: "Voice AI", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Engineering Manager, Cloud Platform", team: "Cloud Platform", locations: "San Francisco" },
  { group: "Engineering", title: "Software Engineer - Observability", team: "Observability", locations: "San Francisco, Toronto, New York, Montreal, Seattle" },
  { group: "Engineering", title: "Docs Engineer", team: "Dedicated Inference", locations: "San Francisco, Remote, Toronto, New York, Montreal, Seattle" },
  { group: "Research", title: "Base Labs Research Scientist", team: "Training", locations: "San Francisco" },
  { group: "Research", title: "Training Applied Researcher", team: "Training", locations: "San Francisco" },
  { group: "Research", title: "Training Research Engineer", team: "Training", locations: "San Francisco" },
  { group: "Research", title: "Base Labs Fellowship", team: "Training", locations: "San Francisco" },
  { group: "Sales", title: "Account Executive - AI Native", team: "AI Native", locations: "San Francisco" },
  { group: "Sales", title: "Account Executive - Strategic", team: "Strategic", locations: "San Francisco" },
  { group: "Sales", title: "Account Executive - Enterprise", team: "Large Enterprise", locations: "New York" },
  { group: "Marketing", title: "Product Marketing Manager, Ecosystem", team: "Product Marketing", locations: "San Francisco" },
  { group: "Marketing", title: "Web Engineer", team: "Marketing", locations: "San Francisco, New York" },
  { group: "Security", title: "Security Engineer", team: "Security", locations: "San Francisco, Remote, Toronto, New York, Montreal, Seattle" },
  { group: "Talent", title: "GTM Recruiter", team: "Talent", locations: "New York, San Francisco" },
  { group: "Solutions Architecture", title: "Solutions Architect", team: "Solutions Architecture", locations: "San Francisco, New York" },
  { group: "Data and Analytics", title: "Data Engineer", team: "Data and Analytics", locations: "San Francisco, New York" },
  { group: "Design", title: "Design Engineer (Brand Team)", team: "Brand Design", locations: "San Francisco, Remote, New York" },
  { group: "Design", title: "Product Designer", team: "Product Design", locations: "San Francisco, New York" },
  { group: "People", title: "Executive Assistant", team: "People", locations: "San Francisco" },
  { group: "Finance", title: "Strategic Finance", team: "Finance", locations: "San Francisco, New York" },
  { group: "Compute", title: "Compute Strategy & Operations", team: "Compute", locations: "San Francisco" },
  { group: "G&A", title: "Partner Enablement Manager", team: "G&A", locations: "San Francisco, New York" },
  { group: "Product", title: "Product Manager, Inference Platform", team: "Product", locations: "San Francisco, New York" },
  { group: "Product", title: "Product Manager, Grid", team: "Product", locations: "San Francisco, New York" },
  { group: "Legal", title: "Legal, Product & Security", team: "Legal", locations: "San Francisco, New York" },
  { group: "Revenue Operations", title: "Sales Analytics Engineer", team: "Revenue Operations", locations: "San Francisco" },
];

export function rolesByGroup(group: string): Role[] {
  return roles.filter((role) => role.group === group);
}
