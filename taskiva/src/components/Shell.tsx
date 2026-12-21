import { DropdownMenu } from "@kobalte/core/dropdown-menu";
import { Popover } from "@kobalte/core/popover";
import { Tooltip } from "@kobalte/core/tooltip";
import {
  AppWindow,
  Bell,
  CalendarDays,
  ChevronDown,
  FileBarChart,
  FolderKanban,
  LayoutGrid,
  ListTodo,
  LogOut,
  Megaphone,
  MessagesSquare,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Sparkles,
  Users,
} from "@lucide/solid";
import { createMemo, createSignal, For, Show, type ParentProps } from "solid-js";
import { useLocation, useNavigate } from "@solidjs/router";
import { searchSnapshot } from "../data/filters";
import { useStore } from "../data/store";
import { useUi } from "../data/ui";
import { Avatar } from "./Avatar";
import { InviteDialog } from "./InviteDialog";
import { NewTaskDialog } from "./NewTaskDialog";
import { PopNumber } from "./PopNumber";

const workspace = [
  { href: "/workspace", label: "Projects", icon: FolderKanban, count: "4", tone: "orange" },
  { href: "/workspace", label: "Workspace", icon: LayoutGrid, tone: "purple" },
  { href: "/collaboration", label: "Collaboration", icon: MessagesSquare, tone: "ink" },
  { href: "/apps", label: "Apps & Tools", icon: AppWindow, tone: "slate" },
];

export function Shell(props: ParentProps) {
  const store = useStore();
  const ui = useUi();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = createSignal("");
  const [searchOpen, setSearchOpen] = createSignal(false);
  const [oracleOpen, setOracleOpen] = createSignal(false);
  const [proOpen, setProOpen] = createSignal(true);

  const hits = createMemo(() => searchSnapshot(store.snapshot(), query()));
  const path = () => location.pathname;

  const go = (href: string) => {
    navigate(href);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <div class="app-frame">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">◎</div>
          <div>
            <strong>Taskiva</strong>
            <span>Garnaco St</span>
          </div>
          <button class="icon-btn t-press t-press--icon t-focus-ring" type="button" aria-label="Sidebar">
            <PanelLeft size={16} />
          </button>
        </div>

        <div class="nav-label-row">
          <p class="nav-label">WORKSPACE</p>
          <button class="icon-btn tiny t-focus-ring" type="button" aria-label="Add project">
            <Plus size={14} />
          </button>
        </div>
        <nav class="nav">
          <For each={workspace}>
            {(item) => {
              const Icon = item.icon;
              return (
                <a
                  href={item.href}
                  class={`nav-item t-focus-ring ${path() === item.href && item.label !== "Projects" ? "is-active-soft" : ""}`}
                >
                  <span class={`nav-ico ${item.tone}`}>
                    <Icon size={14} />
                  </span>
                  <span>{item.label}</span>
                  {item.count ? <em>{item.count}</em> : null}
                </a>
              );
            }}
          </For>
        </nav>

        <p class="nav-label">HOME</p>
        <nav class="nav">
          <a href="/" class={`nav-item t-focus-ring ${path() === "/" ? "is-active" : ""}`}>
            <Sparkles size={16} />
            <span>Overview</span>
            <ChevronDown size={14} />
          </a>
          <a href="/reports" class={`nav-item t-focus-ring ${path() === "/reports" ? "is-active" : ""}`}>
            <FileBarChart size={16} />
            <span>Report Overview</span>
          </a>
          <a href="/tasks" class={`nav-item t-focus-ring ${path() === "/tasks" ? "is-active" : ""}`}>
            <ListTodo size={16} />
            <span>Manage Task</span>
            <span class="t-badge nav-badge" data-open={store.openCount() > 0 ? "true" : "false"}>
              <span class="t-badge-dot">
                <PopNumber value={store.openCount()} />
              </span>
            </span>
          </a>
        </nav>

        <p class="nav-label">
          TEAM <em class="team-count">8</em>
        </p>
        <nav class="nav">
          <a
            href="/teams/marketing"
            class={`nav-item t-focus-ring ${path() === "/teams/marketing" ? "is-active" : ""}`}
          >
            <Megaphone size={16} />
            <span>Marketing & Sales</span>
            <i class="dot blue" />
          </a>
          <a
            href="/teams/branding"
            class={`nav-item t-focus-ring ${path() === "/teams/branding" ? "is-active" : ""}`}
          >
            <Users size={16} />
            <span>Branding</span>
            <i class="dot blue" />
          </a>
        </nav>

        <Show when={proOpen()}>
          <div class="pro-card">
            <button class="pro-close t-focus-ring" type="button" onClick={() => setProOpen(false)} aria-label="Dismiss">
              ×
            </button>
            <span class="pro-kicker">PRO</span>
            <div class="pro-logo">〰</div>
            <strong>Get Premium Features</strong>
            <p>AI scheduling & unlimited teams</p>
            <button
              class="btn btn-blue t-press t-focus-ring"
              type="button"
              onClick={() => store.showToast("Premium stays local in this clone")}
            >
              Subscribe →
            </button>
          </div>
        </Show>

        <div class="sidebar-foot">
          <a href="/settings" class={`nav-item t-focus-ring ${path() === "/settings" ? "is-active-soft" : ""}`}>
            <Settings size={16} />
            <span>Settings</span>
          </a>
          <button
            class="nav-item t-focus-ring"
            type="button"
            onClick={() => void store.saveSettings({ signedIn: false })}
          >
            <LogOut size={16} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div class="main">
        <header class="topbar">
          <div class="hello">
            <Avatar name="Chris Studio" tone="#3b82f6" size={36} />
            <div>
              <strong>Hey, Chris Studio</strong>
              <span>chris.studio@gmail.com</span>
            </div>
          </div>
          <button
            class="oracle t-press t-focus-ring"
            type="button"
            onClick={() => setOracleOpen((value) => !value)}
          >
            <span class="oracle-dot">●</span>
            Oracle Assistant
            <kbd>⌘K</kbd>
          </button>
          <div class="top-actions">
            <Popover open={searchOpen()} onOpenChange={setSearchOpen}>
              <Popover.Trigger class="search t-focus-ring">
                <Search size={15} />
                <input
                  value={query()}
                  placeholder="Search tasks, milestones..."
                  onInput={(event) => {
                    setQuery(event.currentTarget.value);
                    setSearchOpen(true);
                  }}
                />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content class="t-dropdown search-panel is-open" data-origin="top-right">
                  <Show when={hits().length > 0} fallback={<p class="muted">No matches</p>}>
                    <For each={hits()}>
                      {(hit) => (
                        <button class="search-hit t-focus-ring" type="button" onClick={() => go(hit.href)}>
                          <strong>{hit.title}</strong>
                          <span>
                            {hit.kind} · {hit.subtitle}
                          </span>
                        </button>
                      )}
                    </For>
                  </Show>
                </Popover.Content>
              </Popover.Portal>
            </Popover>
            <Tooltip>
              <Tooltip.Trigger class="icon-btn t-press t-press--icon t-focus-ring" aria-label="Calendar">
                <CalendarDays size={16} />
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content class="tooltip-content">Sprint 12 calendar</Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip>
            <button class="icon-btn bell t-press t-press--icon t-focus-ring" type="button" aria-label="Notifications">
              <Bell size={16} />
              <span class="t-badge" data-open={store.snapshot().settings.notifications ? "true" : "false"}>
                <span class="t-badge-dot" />
              </span>
            </button>
            <DropdownMenu>
              <DropdownMenu.Trigger class="avatar-btn t-focus-ring" aria-label="Profile">
                <Avatar name="Chris Studio" tone="#2563eb" size={32} />
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content class="t-dropdown menu is-open" data-origin="top-right">
                  <DropdownMenu.Item class="menu-item" onSelect={() => navigate("/settings")}>
                    Settings
                  </DropdownMenu.Item>
                  <DropdownMenu.Item
                    class="menu-item"
                    onSelect={() => void store.saveSettings({ signedIn: false })}
                  >
                    Log out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu>
            <button
              class="icon-btn t-press t-press--icon t-focus-ring"
              type="button"
              aria-label="Log out"
              onClick={() => void store.saveSettings({ signedIn: false })}
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        <div class="t-panel-slide oracle-panel" data-open={oracleOpen() ? "true" : "false"}>
          Oracle Assistant is ready. Ask about Sprint 12 velocity, blocked deliverables, or the Dec 26 launch.
        </div>

        <div class="t-page-slide page-slot" data-page="1">
          <div class="t-page page-enter" data-page-id="1">
            {props.children}
          </div>
        </div>
      </div>

      <InviteDialog open={ui.inviteOpen()} onOpenChange={ui.setInviteOpen} />
      <NewTaskDialog open={ui.taskOpen()} onOpenChange={ui.setTaskOpen} />
    </div>
  );
}
