import { Link, useParams } from "@tanstack/react-router";
import { useCatalogMutation } from "../../app/catalog";
import { attachDocument, forSpace } from "../../data/catalog";
import { Page, useSpaceCatalog } from "./ui";

export function Knowledge() {
  const { catalog, space } = useSpaceCatalog();
  if (!catalog || !space) return <p>Loading knowledge bases…</p>;
  return (
    <Page title="Knowledge bases">
      <ul className="list">
        {forSpace(catalog.knowledgeBases, space).map((base) => (
          <li key={base.id}>
            <Link to="/knowledge/$id" params={{ id: base.id }}>
              {base.name}
            </Link>
            <span>{base.documents.length} documents</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function KnowledgeDetail() {
  const { id } = useParams({ strict: false });
  const { catalog } = useSpaceCatalog();
  const attach = useCatalogMutation(
    ({ name, text }: { name: string; text: string }) =>
      attachDocument(id!, name, text),
  );
  const base = catalog?.knowledgeBases.find((item) => item.id === id);
  if (!catalog) return <p>Loading knowledge base…</p>;
  if (!base)
    return (
      <Page title="Knowledge base">
        <p>
          Knowledge base not found. <Link to="/knowledge">Back</Link>
        </p>
      </Page>
    );
  return (
    <Page
      title={base.name}
      action={
        <label className="pill">
          Attach file
          <input
            type="file"
            hidden
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              attach.mutate({ name: file.name, text: await file.text() });
              event.target.value = "";
            }}
          />
        </label>
      }
    >
      <p>{base.space}</p>
      <ul className="list">
        {base.documents.map((doc) => (
          <li key={doc.id}>
            <strong>{doc.name}</strong>
            {doc.pii && <span className="chip failed">PII</span>}
            <span>{doc.text}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}
