import { Link } from "@tanstack/react-router";
import { forSpace, gpuPercent } from "../../data/catalog";
import { Page, useSpaceCatalog } from "./ui";

export function Home() {
  const { catalog, space, error } = useSpaceCatalog();
  if (error) return <p role="alert">Cannot load the overview.</p>;
  if (!catalog || !space) return <p>Loading overview…</p>;
  const models = forSpace(catalog.models, space);
  const deployments = forSpace(catalog.deployments, space);
  const failed = deployments.filter((item) => item.status === "failed");
  const usage = catalog.usage.find((item) => item.space === space);

  return (
    <Page
      title={`${space} overview`}
      action={
        <Link className="pill" to="/ask">
          Ask Grove
        </Link>
      }
    >
      <div className="cards">
        <article>
          <small>Models</small>
          <strong>{models.length}</strong>
          <span>
            {models.filter((item) => item.status === "live").length} live
          </span>
        </article>
        <article>
          <small>Deployments</small>
          <strong>{deployments.length}</strong>
          <span>{failed.length} failed</span>
        </article>
        <article>
          <small>GPU hours</small>
          <strong>{gpuPercent(catalog, space)}%</strong>
          <span>
            {usage?.gpuHours ?? 0} of {usage?.gpuLimit ?? 0}
          </span>
        </article>
        <article>
          <small>Requests</small>
          <strong>{usage?.requests ?? 0}</strong>
          <span>${usage?.cost ?? 0} this period</span>
        </article>
      </div>
      <h2>Recent incidents</h2>
      {!failed.length && <p>No failed deployments in {space}.</p>}
      <ul className="list">
        {failed.map((item) => (
          <li key={item.id}>
            <Link to="/deployments/$id" params={{ id: item.id }}>
              {item.name} · {item.version}
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
