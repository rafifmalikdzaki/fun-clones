import { A } from "../components/Link";

const stubs = {
  research: { title: "Research", dest: "labs.baseten.co", copy: "Base Labs publishes research on post-training, continual learning, and inference." },
  docs: { title: "Docs", dest: "docs.baseten.co", copy: "Product documentation lives on the Baseten docs site." },
  login: { title: "Log in", dest: "login.baseten.co", copy: "The real app login is outside this marketing clone." },
  status: { title: "Status", dest: "status.baseten.co", copy: "Live service status and incident history." },
  github: { title: "GitHub", dest: "github.com/basetenlabs", copy: "Open-source projects such as Truss live on GitHub." },
  linkedin: { title: "LinkedIn", dest: "linkedin.com/company/baseten", copy: "Company updates on LinkedIn." },
  x: { title: "X", dest: "x.com/baseten", copy: "Product notes and launches on X." },
} as const;

export function Stub(props: { kind: keyof typeof stubs }) {
  const stub = stubs[props.kind];
  return (
    <section class="wrap page-hero prose">
      <h1>{stub.title}</h1>
      <p class="lede">{stub.copy}</p>
      <p>This clone stays self-contained. The live destination is {stub.dest}.</p>
      <p><A href="/">Back to home</A></p>
    </section>
  );
}

export function NotFound() {
  return (
    <section class="wrap page-hero">
      <h1>Page not found</h1>
      <p><A href="/">Back to home</A></p>
    </section>
  );
}
