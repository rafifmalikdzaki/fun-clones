import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Bot,
  ChartPie,
  ChevronsUpDown,
  CircleHelp,
  Cloud,
  Database,
  Ellipsis,
  FileText,
  FlaskConical,
  House,
  Leaf,
  Network,
  PanelLeft,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Skull,
  WandSparkles,
} from "lucide-react";
import { counts, gpuPercent } from "../../data/catalog";
import { spaces, type Catalog, type Space } from "../../data/types";

const spaceIcons = [Network, Cloud, Leaf, Skull];
const pages = [
  ["/models", ChartPie, "Models", "models"],
  ["/knowledge", Database, "Knowledge bases", "knowledgeBases"],
  ["/deployments", Server, "Deployments", "deployments"],
  ["/agents", Bot, "Agents"],
  ["/evaluations", FlaskConical, "Evaluations"],
  ["/security", ShieldCheck, "Security & access"],
  ["/usage", ChartPie, "Usage & billing"],
] as const;

export function Sidebar({
  catalog,
  toggle,
  search,
  notify,
  selectSpace,
}: {
  catalog: Catalog;
  toggle: () => void;
  search: () => void;
  notify: () => void;
  selectSpace: (space: Space) => void;
}) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const totals = counts(catalog);
  const unread = catalog.notifications.some((item) => !item.read);
  const space = catalog.settings.currentSpace;

  return (
    <aside>
      <div className="brand">
        <img src="/grove.svg" alt="" /> Grove <ChevronsUpDown />
        <button
          className={unread ? "bell" : undefined}
          title="Notifications"
          aria-label="Notifications"
          onClick={notify}
        >
          <Bell />
        </button>
        <button aria-label="Search" onClick={search}>
          <Search />
        </button>
        <button onClick={toggle} aria-label="Hide sidebar">
          <PanelLeft />
        </button>
      </div>
      <div className="tabs">
        <Link to="/" className={path === "/" ? "active" : undefined}>
          <House />
          Home
        </Link>
        <Link
          to="/ask"
          className={
            path.startsWith("/ask") || path.startsWith("/chat")
              ? "active"
              : undefined
          }
          aria-label="Ask Grove — new chat"
        >
          <WandSparkles />
          Ask Grove
        </Link>
      </div>
      <nav>
        {pages.map(([to, Icon, label, countKey]) => (
          <Link
            key={to}
            to={to}
            className={path.startsWith(to) ? "active" : undefined}
          >
            <Icon />
            {label}
            <small>
              {countKey
                ? totals[countKey]
                : label === "Agents"
                  ? "✦ AI"
                  : undefined}
            </small>
          </Link>
        ))}
      </nav>
      <p>Spaces</p>
      {spaces.map((item, index) => {
        const Icon = spaceIcons[index];
        return (
          <button
            className={item === space ? "space current" : "space"}
            key={item}
            onClick={() => selectSpace(item)}
          >
            <Icon />
            {item}
            {item === "Production" && <em>/ LIVE</em>}
          </button>
        );
      })}
      <footer>
        <div className="meter">
          <i />
          GPU hours · December <span>{gpuPercent(catalog, space)}%</span>
        </div>
        <Link to="/docs">
          <FileText />
          Documentation
        </Link>
        <Link to="/support">
          <CircleHelp />
          Support
        </Link>
        <Link to="/settings">
          <Settings />
          Settings
        </Link>
        <div className="profile">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#dae9fc" />
            <path fill="#356347" d="M14 24L24 10V24" />
            <path fill="#335688" d="M0 24Q8 6 22 24" />
            <path fill="#c98d71" d="M6 8Q14 2 16 13Q15 20 9 16Z" />
            <path
              fill="#242033"
              d="M6 15Q1 4 12 4L17 7L8 9ZM10 14L16 13Q15 20 10 14"
            />
          </svg>
          <div>
            {catalog.settings.displayName}
            <span>{catalog.settings.role}</span>
          </div>
          <Ellipsis />
        </div>
      </footer>
    </aside>
  );
}
