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

export const spaces = [
  "Production",
  "Private cloud · AWS",
  "Staging",
  "Sandbox",
];
const spaceIcons = [Network, Cloud, Leaf, Skull];
const pages = [
  [ChartPie, "Models", "12"],
  [Database, "Knowledge bases", "6"],
  [Server, "Deployments", "8"],
  [Bot, "Agents", "✦ AI"],
  [FlaskConical, "Evaluations"],
  [ShieldCheck, "Security & access"],
  [ChartPie, "Usage & billing"],
] as const;

export function Sidebar({
  toggle,
  reset,
  selectSpace,
}: {
  toggle: () => void;
  reset: () => void;
  selectSpace: (value: string) => void;
}) {
  return (
    <aside>
      <div className="brand">
        <img src="/grove.svg" alt="" /> Grove <ChevronsUpDown />
        <button disabled title="Notifications unavailable" className="bell">
          <Bell />
        </button>
        <button disabled title="Search unavailable">
          <Search />
        </button>
        <button onClick={toggle} aria-label="Hide sidebar">
          <PanelLeft />
        </button>
      </div>
      <div className="tabs">
        <button onClick={reset}>
          <House />
          Home
        </button>
        <button onClick={reset} aria-label="Ask Grove — new chat">
          <WandSparkles />
          Ask Grove
        </button>
      </div>
      <nav title="Preview only">
        {pages.map(([Icon, label, count]) => (
          <button disabled key={label}>
            <Icon />
            {label}
            <small>{count}</small>
          </button>
        ))}
      </nav>
      <p>Spaces</p>
      {spaces.map((space, index) => {
        const Icon = spaceIcons[index];
        return (
          <button
            className="space"
            key={space}
            onClick={() => selectSpace(space)}
          >
            <Icon />
            {space}
            {!index && <em>/ LIVE</em>}
          </button>
        );
      })}
      <footer>
        <div className="meter">
          <i />
          GPU hours · December <span>25%</span>
        </div>
        <button disabled title="Preview only">
          <FileText />
          Documentation
        </button>
        <button disabled title="Preview only">
          <CircleHelp />
          Support
        </button>
        <button disabled title="Preview only">
          <Settings />
          Settings
        </button>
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
            Yasir Noori<span>Platform admin</span>
          </div>
          <Ellipsis />
        </div>
      </footer>
    </aside>
  );
}
