import { useState } from "react";
import { useCatalogMutation } from "../../app/catalog";
import {
  forSpace,
  runAgent,
  runEvaluation,
  saveSettings,
  saveSupport,
  setAgentEnabled,
} from "../../data/catalog";
import { Page, Status, useSpaceCatalog } from "./ui";

export function Agents() {
  const { catalog, space } = useSpaceCatalog();
  const toggle = useCatalogMutation(
    ({ id, enabled }: { id: string; enabled: boolean }) =>
      setAgentEnabled(id, enabled),
  );
  const run = useCatalogMutation(runAgent);
  if (!catalog || !space) return <p>Loading agents…</p>;
  return (
    <Page title="Agents">
      {run.isError && <p role="alert">{(run.error as Error).message}</p>}
      <ul className="list">
        {forSpace(catalog.agents, space).map((agent) => (
          <li key={agent.id}>
            <strong>{agent.name}</strong>
            <Status value={agent.enabled ? "live" : "paused"} />
            <button
              className="pill"
              onClick={() =>
                toggle.mutate({ id: agent.id, enabled: !agent.enabled })
              }
            >
              {agent.enabled ? "Disable" : "Enable"}
            </button>
            <button className="pill" onClick={() => run.mutate(agent.id)}>
              Run
            </button>
            {agent.lastRun && <span>{agent.lastRun}</span>}
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Evaluations() {
  const { catalog, space } = useSpaceCatalog();
  const run = useCatalogMutation(runEvaluation);
  if (!catalog || !space) return <p>Loading evaluations…</p>;
  return (
    <Page title="Evaluations">
      <ul className="list">
        {forSpace(catalog.evaluations, space).map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <span>{item.model}</span>
            <Status value={item.status} />
            {item.score != null && <span>{item.score}</span>}
            <button className="pill" onClick={() => run.mutate(item.id)}>
              Run
            </button>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Security() {
  const { catalog, space } = useSpaceCatalog();
  if (!catalog || !space) return <p>Loading access…</p>;
  return (
    <Page title="Security & access">
      <h2>Members</h2>
      <ul className="list">
        {catalog.members.map((member) => (
          <li key={member.id}>
            <strong>{member.name}</strong>
            <span>{member.role}</span>
          </li>
        ))}
      </ul>
      <h2>Keys</h2>
      <ul className="list">
        {catalog.keys.map((key) => (
          <li key={key.id}>
            <strong>{key.name}</strong>
            <span>…{key.last4}</span>
            <span>{key.created}</span>
          </li>
        ))}
      </ul>
      <h2>Audit log</h2>
      <ul className="list">
        {catalog.audit
          .filter((item) => item.space === space)
          .map((item) => (
            <li key={item.id}>
              <strong>{item.action}</strong>
              <span>
                {item.actor} · {item.at}
              </span>
            </li>
          ))}
      </ul>
    </Page>
  );
}

export function Usage() {
  const { catalog, space } = useSpaceCatalog();
  if (!catalog || !space) return <p>Loading usage…</p>;
  const usage = catalog.usage.find((item) => item.space === space);
  return (
    <Page title="Usage & billing">
      <div className="cards">
        <article>
          <small>Requests</small>
          <strong>{usage?.requests ?? 0}</strong>
        </article>
        <article>
          <small>GPU cost</small>
          <strong>${usage?.cost ?? 0}</strong>
        </article>
        <article>
          <small>GPU hours</small>
          <strong>
            {usage?.gpuHours ?? 0}/{usage?.gpuLimit ?? 0}
          </strong>
        </article>
      </div>
      <p>Billing is a local summary. No payments are collected.</p>
    </Page>
  );
}

export function Docs() {
  const { catalog } = useSpaceCatalog();
  if (!catalog) return <p>Loading documentation…</p>;
  return (
    <Page title="Documentation">
      {catalog.articles.map((article) => (
        <article className="doc" key={article.id}>
          <h2>{article.title}</h2>
          <p>{article.body}</p>
        </article>
      ))}
    </Page>
  );
}

export function Support() {
  const { catalog } = useSpaceCatalog();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const save = useCatalogMutation(() => saveSupport(subject, body));
  if (!catalog) return <p>Loading support…</p>;
  return (
    <Page title="Support">
      <form
        className="stack"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate(undefined, {
            onSuccess: () => {
              setSubject("");
              setBody("");
            },
          });
        }}
      >
        <input
          aria-label="Support subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Subject"
        />
        <textarea
          aria-label="Support details"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="What happened?"
        />
        <button className="pill" disabled={save.isPending}>
          Save request
        </button>
      </form>
      {save.isError && <p role="alert">Enter a subject and details.</p>}
      <ul className="list">
        {catalog.support.map((item) => (
          <li key={item.id}>
            <strong>{item.subject}</strong>
            <span>{item.body}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Settings() {
  const { catalog } = useSpaceCatalog();
  const [name, setName] = useState<string>();
  const [role, setRole] = useState<string>();
  const save = useCatalogMutation(() =>
    saveSettings(
      name ?? catalog!.settings.displayName,
      role ?? catalog!.settings.role,
    ),
  );
  if (!catalog) return <p>Loading settings…</p>;
  return (
    <Page title="Settings">
      <form
        className="stack"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate(undefined);
        }}
      >
        <label>
          Display name
          <input
            aria-label="Display name"
            value={name ?? catalog.settings.displayName}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label>
          Role
          <input
            aria-label="Role"
            value={role ?? catalog.settings.role}
            onChange={(event) => setRole(event.target.value)}
          />
        </label>
        <button className="pill">Save profile</button>
      </form>
      {save.isError && <p role="alert">Enter a display name.</p>}
      {save.isSuccess && <p>Profile saved on this device.</p>}
    </Page>
  );
}
