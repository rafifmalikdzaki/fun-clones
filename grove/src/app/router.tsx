import { useQuery } from "@tanstack/react-query";
import {
  createRootRoute,
  createRoute,
  createRouter,
  createHashHistory,
  Outlet,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { readChats, historyKey } from "../data/chats";
import { Ask } from "../features/ask/Ask";
import { Shell } from "../features/shell/Shell";
import { Home } from "../features/pages/Home";
import { ModelDetail, Models } from "../features/pages/Models";
import { Knowledge, KnowledgeDetail } from "../features/pages/Knowledge";
import { DeploymentDetail, Deployments } from "../features/pages/Deployments";
import {
  Agents,
  Docs,
  Evaluations,
  Security,
  Settings,
  Support,
  Usage,
} from "../features/pages/Ops";

function AskScreen() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const { data: chats, error } = useQuery({
    queryKey: historyKey,
    queryFn: readChats,
    retry: false,
  });
  if (error)
    return (
      <p role="alert">
        Cannot read Grove history. Check your local storage settings.
      </p>
    );
  if (!chats) return <p>Loading conversations…</p>;
  const chat = chats.find((item) => item.id === id);
  if (id && !chat)
    return (
      <p>
        Conversation not found. <a href="#/ask">Start a new chat</a>
      </p>
    );
  function open(target?: string) {
    if (target) void navigate({ to: "/ask/$id", params: { id: target } });
    else void navigate({ to: "/ask" });
  }
  return <Ask key={id} chat={chat} chats={chats} open={open} />;
}

const root = createRootRoute({
  component: () => (
    <Shell>
      <Outlet />
    </Shell>
  ),
});
const routeTree = root.addChildren([
  createRoute({ getParentRoute: () => root, path: "/", component: Home }),
  createRoute({
    getParentRoute: () => root,
    path: "/ask",
    component: AskScreen,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/ask/$id",
    component: AskScreen,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/chat/$id",
    component: AskScreen,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/models",
    component: Models,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/models/$id",
    component: ModelDetail,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/knowledge",
    component: Knowledge,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/knowledge/$id",
    component: KnowledgeDetail,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/deployments",
    component: Deployments,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/deployments/$id",
    component: DeploymentDetail,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/agents",
    component: Agents,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/evaluations",
    component: Evaluations,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/security",
    component: Security,
  }),
  createRoute({ getParentRoute: () => root, path: "/usage", component: Usage }),
  createRoute({ getParentRoute: () => root, path: "/docs", component: Docs }),
  createRoute({
    getParentRoute: () => root,
    path: "/support",
    component: Support,
  }),
  createRoute({
    getParentRoute: () => root,
    path: "/settings",
    component: Settings,
  }),
]);
export const router = createRouter({ routeTree, history: createHashHistory() });
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
