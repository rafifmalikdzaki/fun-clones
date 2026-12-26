import { Link, useParams } from "@tanstack/react-router";
import { useCatalogMutation } from "../../app/catalog";
import {
  forSpace,
  promoteDeployment,
  rollbackDeployment,
} from "../../data/catalog";
import { Page, Status, useSpaceCatalog } from "./ui";

export function Deployments() {
  const { catalog, space } = useSpaceCatalog();
  if (!catalog || !space) return <p>Loading deployments…</p>;
  return (
    <Page title="Deployments">
      <ul className="list">
        {forSpace(catalog.deployments, space).map((item) => (
          <li key={item.id}>
            <Link to="/deployments/$id" params={{ id: item.id }}>
              {item.name}
            </Link>
            <Status value={item.status} />
            <span>{item.version}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function DeploymentDetail() {
  const { id } = useParams({ strict: false });
  const { catalog } = useSpaceCatalog();
  const promote = useCatalogMutation(() => promoteDeployment(id!));
  const rollback = useCatalogMutation(() => rollbackDeployment(id!));
  const item = catalog?.deployments.find((entry) => entry.id === id);
  if (!catalog) return <p>Loading deployment…</p>;
  if (!item)
    return (
      <Page title="Deployment">
        <p>
          Deployment not found. <Link to="/deployments">Back</Link>
        </p>
      </Page>
    );
  return (
    <Page
      title={item.name}
      action={
        <>
          <button className="pill" onClick={() => promote.mutate(undefined)}>
            Promote
          </button>
          <button className="pill" onClick={() => rollback.mutate(undefined)}>
            Rollback
          </button>
        </>
      }
    >
      <p>
        {item.model} · {item.space} · {item.version}
        {item.previousVersion ? ` · previous ${item.previousVersion}` : ""}
      </p>
      <Status value={item.status} />
    </Page>
  );
}
