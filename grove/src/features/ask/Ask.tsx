import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { History, PanelLeft, X } from "lucide-react";
import { historyKey, send, type Chat } from "../../data/chats";
import { Sidebar } from "./Sidebar";
import { Welcome, Suggestions, Templates } from "./Starters";
import { Composer } from "./Composer";
import "./ask.css";

const defaults = {
  model: "claims-assist",
  source: "Legal docs",
  space: "Production",
};

export function Ask({
  chat,
  chats,
  open,
}: {
  chat?: Chat;
  chats: Chat[];
  open: (id?: string) => void;
}) {
  const [context, update] = useState(chat?.turns.at(-1)?.context ?? defaults);
  const [draft, edit] = useState("");
  const [sidebar, showSidebar] = useState(() => window.innerWidth > 800);
  const history = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const client = useQueryClient();
  const message = useMutation({
    mutationFn: send,
    onSuccess(next) {
      client.setQueryData(historyKey, next);
      edit("");
      if (!chat) open(next[0].id);
    },
  });
  const pending = message.isPending;
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (chat && !pending) input.current?.focus();
  }, [chat, pending]);

  function pick(text: string) {
    edit(text);
    input.current?.focus();
  }
  function reset() {
    if (pending) return;
    edit("");
    message.reset();
    update(defaults);
    if (window.innerWidth <= 800) showSidebar(false);
    if (chat) open();
  }
  function submit() {
    if (!pending && draft.trim())
      message.mutate({ id: chat?.id, draft, context });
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
            reset={reset}
            toggle={() => showSidebar(false)}
            selectSpace={(space) => {
              if (!pending) update({ ...context, space });
              if (window.innerWidth <= 800) showSidebar(false);
            }}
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
          <button onClick={reset}>Home</button>
          <span>/</span>
          <strong>Ask Grove</strong>
          <div className="status">
            {context.space}
            <span>· Private</span>
          </div>
          <button
            className="pill"
            disabled={pending}
            onClick={() => history.current?.showModal()}
          >
            <History />
            History
          </button>
        </header>
        <div className="workspace">
          {(chat || pending) && (
            <div ref={log} className="thread" role="log">
              {chat?.turns.map((turn, i) => (
                <article key={i}>
                  <p>{turn.prompt}</p>
                  <strong>Grove · Simulated reply</strong>
                  <p>{turn.reply}</p>
                </article>
              ))}
              {pending && (
                <article>
                  <p>{draft}</p>
                  <strong>Preparing simulated reply…</strong>
                </article>
              )}
            </div>
          )}
          <div className="center">
            {!chat && !pending && <Welcome />}
            {message.isError && (
              <p role="alert">
                Could not save this reply. Check local storage and retry.
              </p>
            )}
            <Composer
              {...{ input, draft, edit, context, update, submit, pending }}
            />
            {!chat && !pending && <Suggestions pick={pick} />}
          </div>
          {!chat && !pending && <Templates pick={pick} />}
        </div>
      </main>
      <dialog ref={history} aria-label="History">
        <h2>
          History
          <button
            aria-label="Close history"
            onClick={() => history.current?.close()}
          >
            <X />
          </button>
        </h2>
        <button
          className="pill"
          onClick={() => {
            history.current?.close();
            reset();
          }}
        >
          New chat
        </button>
        {!chats.length && <p>No conversations yet.</p>}
        {chats.map((item) => (
          <button
            className="entry"
            key={item.id}
            onClick={() => {
              history.current?.close();
              open(item.id);
            }}
          >
            {item.turns[0].prompt}
          </button>
        ))}
      </dialog>
    </div>
  );
}
