import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { History, X } from "lucide-react";
import { useCatalog } from "../../app/catalog";
import { defaultContext, historyKey, send, type Chat } from "../../data/chats";
import { Welcome, Suggestions, Templates } from "./Starters";
import { Composer } from "./Composer";

export function Ask({
  chat,
  chats,
  open,
}: {
  chat?: Chat;
  chats: Chat[];
  open: (id?: string) => void;
}) {
  const { data: catalog } = useCatalog();
  const [context, update] = useState(
    () => chat?.turns.at(-1)?.context ?? defaultContext(),
  );
  const [draft, edit] = useState("");
  const [attachment, setAttachment] = useState<string>();
  const history = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const client = useQueryClient();
  const message = useMutation({
    mutationFn: send,
    onSuccess(next) {
      client.setQueryData(historyKey, next);
      edit("");
      setAttachment(undefined);
      if (!chat) open(next[0].id);
    },
  });
  const pending = message.isPending;
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (chat && !pending) input.current?.focus();
  }, [chat, pending]);
  useEffect(() => {
    if (!chat && catalog)
      update((current) =>
        current.space === catalog.settings.currentSpace
          ? current
          : defaultContext(catalog.settings.currentSpace),
      );
  }, [catalog, chat]);

  function pick(text: string) {
    edit(text);
    input.current?.focus();
  }
  function reset() {
    if (pending) return;
    edit("");
    setAttachment(undefined);
    message.reset();
    update(defaultContext(catalog?.settings.currentSpace));
    if (chat) open();
  }
  function submit() {
    if (!pending && draft.trim())
      message.mutate({ id: chat?.id, draft, context, attachment });
  }

  if (!catalog) return <p>Loading Ask Grove…</p>;

  return (
    <div className="ask">
      <div className="ask-bar">
        <button
          className="pill"
          disabled={pending}
          onClick={() => history.current?.showModal()}
        >
          <History />
          History
        </button>
      </div>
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
                <p>
                  {draft}
                  {attachment ? `\nAttached: ${attachment}` : ""}
                </p>
                <strong>Preparing simulated reply…</strong>
              </article>
            )}
          </div>
        )}
        <div className="center">
          {!chat && !pending && <Welcome name={catalog.settings.displayName} />}
          {message.isError && (
            <p role="alert">
              Could not save this reply. Check local storage and retry.
            </p>
          )}
          <Composer
            input={input}
            draft={draft}
            edit={edit}
            context={context}
            update={update}
            submit={submit}
            pending={pending}
            attachment={attachment}
            attach={setAttachment}
            models={catalog.models.map((item) => item.name)}
            sources={catalog.knowledgeBases.map((item) => item.name)}
            counts={Object.fromEntries(
              catalog.knowledgeBases.map((item) => [
                item.name,
                item.documents.length,
              ]),
            )}
          />
          {!chat && !pending && <Suggestions pick={pick} />}
        </div>
        {!chat && !pending && <Templates pick={pick} />}
      </div>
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
