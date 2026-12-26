import { useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { PanelLeft, X } from "lucide-react";
import { useCatalog, useCatalogMutation } from "../../app/catalog";
import {
  markNotificationRead,
  searchCatalog,
  setSpace,
} from "../../data/catalog";
import { readChats } from "../../data/chats";
import type { Space } from "../../data/types";
import { Sidebar } from "./Sidebar";
import "./shell.css";

const titles: Record<string, string> = {
  "/": "Home",
  "/ask": "Ask Grove",
  "/models": "Models",
  "/knowledge": "Knowledge bases",
  "/deployments": "Deployments",
  "/agents": "Agents",
  "/evaluations": "Evaluations",
  "/security": "Security & access",
  "/usage": "Usage & billing",
  "/docs": "Documentation",
  "/support": "Support",
  "/settings": "Settings",
};

export function Shell({ children }: { children: ReactNode }) {
  const { data: catalog, error } = useCatalog();
  const [sidebar, showSidebar] = useState(() => window.innerWidth > 800);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLDialogElement>(null);
  const notes = useRef<HTMLDialogElement>(null);
  const path = useRouterState({ select: (state) => state.location.pathname });
  const changeSpace = useCatalogMutation(setSpace);
  const markRead = useCatalogMutation(markNotificationRead);

  if (error)
    return (
      <p role="alert">
        Cannot read Grove data. Check your local storage settings.
      </p>
    );
  if (!catalog) return <p>Loading Grove…</p>;

  const title =
    titles[path] ??
    (path.startsWith("/ask") || path.startsWith("/chat")
      ? "Ask Grove"
      : path.startsWith("/models")
        ? "Models"
        : path.startsWith("/knowledge")
          ? "Knowledge bases"
          : path.startsWith("/deployments")
            ? "Deployments"
            : "Grove");
  const hits = [
    ...searchCatalog(catalog, query),
    ...readChats()
      .filter((chat) =>
        chat.turns[0]?.prompt
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
      .map((chat) => ({
        kind: "Chat",
        id: chat.id,
        title: chat.turns[0].prompt,
        href: `/ask/${chat.id}`,
      })),
  ];

  function pickSpace(space: Space) {
    changeSpace.mutate(space);
    if (window.innerWidth <= 800) showSidebar(false);
  }

  return (
    <div className="frame">
      {sidebar && (
        <>
          <button
            className="shade"
            aria-label="Close navigation"
            onClick={() => showSidebar(false)}
          />
          <Sidebar
            catalog={catalog}
            toggle={() => showSidebar(false)}
            search={() => search.current?.showModal()}
            notify={() => notes.current?.showModal()}
            selectSpace={pickSpace}
          />
        </>
      )}
      <main>
        <header>
          {!sidebar && (
            <button aria-label="Show sidebar" onClick={() => showSidebar(true)}>
              <PanelLeft />
            </button>
          )}
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>{title}</strong>
          <div className="status">
            {catalog.settings.currentSpace}
            <span>· Private</span>
          </div>
        </header>
        {children}
      </main>
      <dialog ref={search} aria-label="Search">
        <h2>
          Search
          <button
            aria-label="Close search"
            onClick={() => search.current?.close()}
          >
            <X />
          </button>
        </h2>
        <input
          aria-label="Search Grove"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find models, knowledge bases, deployments, agents, or chats"
        />
        {!query.trim() && <p>Type to search this workspace.</p>}
        {query.trim() && !hits.length && <p>No matches.</p>}
        {hits.map((hit) => (
          <a
            className="entry"
            key={`${hit.kind}-${hit.id}`}
            href={`#${hit.href}`}
            onClick={() => search.current?.close()}
          >
            {hit.kind}: {hit.title}
          </a>
        ))}
      </dialog>
      <dialog ref={notes} aria-label="Notifications">
        <h2>
          Notifications
          <button
            aria-label="Close notifications"
            onClick={() => notes.current?.close()}
          >
            <X />
          </button>
        </h2>
        {catalog.notifications.map((item) => (
          <button
            className="entry"
            key={item.id}
            onClick={() => markRead.mutate(item.id)}
          >
            <strong>{item.read ? item.title : `Unread · ${item.title}`}</strong>
            <span>{item.body}</span>
          </button>
        ))}
      </dialog>
    </div>
  );
}
