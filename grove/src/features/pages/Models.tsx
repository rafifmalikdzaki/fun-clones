import { Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { useCatalogMutation } from "../../app/catalog";
import { createModel, forSpace, setModelStatus } from "../../data/catalog";
import { Page, Status, useSpaceCatalog } from "./ui";

export function Models() {
  const { catalog, space } = useSpaceCatalog();
  const [name, setName] = useState("");
  const create = useCatalogMutation(() => createModel(name));
  if (!catalog || !space) return <p>Loading models…</p>;
  const models = forSpace(catalog.models, space);

  return (
    <Page
      title="Models"
      action={
        <form
          className="inline"
          onSubmit={(event) => {
            event.preventDefault();
            create.mutate(undefined, { onSuccess: () => setName("") });
          }}
        >
          <input
            aria-label="New model name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="New model"
          />
          <button className="pill" disabled={!name.trim() || create.isPending}>
            Create
          </button>
        </form>
      }
    >
      {create.isError && <p role="alert">Could not create that model.</p>}
      <ul className="list">
        {models.map((model) => (
          <li key={model.id}>
            <Link to="/models/$id" params={{ id: model.id }}>
              {model.name}
            </Link>
            <Status value={model.status} />
            <span>{model.latencyMs} ms</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function ModelDetail() {
  const { id } = useParams({ strict: false });
  const { catalog } = useSpaceCatalog();
  const pause = useCatalogMutation(() =>
    setModelStatus(
      id!,
      catalog?.models.find((item) => item.id === id)?.status === "paused"
        ? "live"
        : "paused",
    ),
  );
  const model = catalog?.models.find((item) => item.id === id);
  if (!catalog) return <p>Loading model…</p>;
  if (!model)
    return (
      <Page title="Model">
        <p>
          Model not found. <Link to="/models">Back to models</Link>
        </p>
      </Page>
    );
  return (
    <Page
      title={model.name}
      action={
        <button className="pill" onClick={() => pause.mutate(undefined)}>
          {model.status === "paused" ? "Resume" : "Pause"}
        </button>
      }
    >
      <p>
        {model.space} · {model.accuracy}% accuracy · {model.requests} requests
      </p>
      <Status value={model.status} />
    </Page>
  );
}
