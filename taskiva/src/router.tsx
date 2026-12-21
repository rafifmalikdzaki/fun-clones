import { createRouter, hashHistory } from "@solidjs/router";
import Overview from "./pages/Overview";
import Reports from "./pages/Reports";
import Tasks from "./pages/Tasks";
import Team from "./pages/Team";
import Workspace from "./pages/Workspace";
import Collaboration from "./pages/Collaboration";
import Apps from "./pages/Apps";
import Settings from "./pages/Settings";

export const Router = createRouter({
  history: hashHistory(),
  routes: [
    { path: "/", component: Overview },
    { path: "/reports", component: Reports },
    { path: "/tasks", component: Tasks },
    { path: "/teams/marketing", component: () => <Team team="marketing" title="Marketing & Sales" /> },
    { path: "/teams/branding", component: () => <Team team="branding" title="Branding" /> },
    { path: "/workspace", component: Workspace },
    { path: "/collaboration", component: Collaboration },
    { path: "/apps", component: Apps },
    { path: "/settings", component: Settings },
    { path: "*404", component: Overview },
  ],
});
