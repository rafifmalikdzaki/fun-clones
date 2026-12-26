import { useQuery } from "@tanstack/react-query";
import {
  createRootRoute,
  createRoute,
  createRouter,
  createHashHistory,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import { readChats, historyKey } from "../data/chats";
import { Ask } from "../features/ask/Ask";

function Screen() {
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
        Conversation not found. <a href="#/">Start a new chat</a>
      </p>
    );
  function open(target?: string) {
    if (target) void navigate({ to: "/chat/$id", params: { id: target } });
    else void navigate({ to: "/" });
  }
  return <Ask key={id} chat={chat} chats={chats} open={open} />;
}

const root = createRootRoute();
const routeTree = root.addChildren([
  createRoute({ getParentRoute: () => root, path: "/", component: Screen }),
  createRoute({
    getParentRoute: () => root,
    path: "/chat/$id",
    component: Screen,
  }),
]);
export const router = createRouter({ routeTree, history: createHashHistory() });
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
