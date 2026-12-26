import {
  ArrowUp,
  Box,
  ChevronDown,
  Database,
  Mic,
  Plus,
  Plug,
  Snowflake,
  Cloud,
  Layers,
  ChartPie,
  X,
  Server,
  type LucideIcon,
} from "lucide-react";
import { useState, type Ref } from "react";
import type { Context } from "../../data/chats";
import { spaces } from "../../data/types";

function Picker({
  label,
  value,
  options,
  change,
  icon: Icon,
  extra,
}: {
  label: string;
  value: string;
  options: string[];
  change: (value: string) => void;
  icon: LucideIcon;
  extra?: string;
}) {
  return (
    <label className="picker">
      <Icon />
      {value}
      {extra && <span>{extra}</span>}
      <ChevronDown />
      <select
        aria-label={label}
        value={value}
        onChange={(event) => change(event.target.value)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

type Props = {
  input: Ref<HTMLTextAreaElement>;
  draft: string;
  edit: (value: string) => void;
  context: Context;
  update: (value: Context) => void;
  submit: () => void;
  pending: boolean;
  attachment?: string;
  attach: (name?: string) => void;
  models: string[];
  sources: string[];
  counts: Record<string, number>;
};

export function Composer({
  input,
  draft,
  edit,
  context,
  update,
  submit,
  pending,
  attachment,
  attach,
  models,
  sources,
  counts,
}: Props) {
  const [sourcesOpen, setSources] = useState(true);
  return (
    <div className="composer">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <textarea
          ref={input}
          aria-label="Question"
          placeholder="Ask Grove about your models, data, or deployments..."
          value={draft}
          disabled={pending}
          onChange={(event) => edit(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              submit();
            }
          }}
        />
        {attachment && <p className="attached">Attached: {attachment}</p>}
        <fieldset disabled={pending}>
          <label className="round" title="Attach a local file">
            <Plus />
            <input
              type="file"
              hidden
              aria-label="Attach file"
              onChange={(event) => {
                attach(event.target.files?.[0]?.name);
                event.target.value = "";
              }}
            />
          </label>
          <i />
          <Picker
            icon={Box}
            label="Model"
            options={models}
            value={context.model}
            change={(model) => update({ ...context, model })}
          />
          <Picker
            icon={Database}
            label="Knowledge base"
            options={sources}
            value={context.source}
            extra={
              counts[context.source]
                ? String(counts[context.source])
                : undefined
            }
            change={(source) => update({ ...context, source })}
          />
          <Picker
            icon={ChartPie}
            label="Environment"
            options={[...spaces]}
            value={context.space}
            change={(space) => update({ ...context, space })}
          />
          <button type="button" disabled title="Microphone unavailable">
            <Mic />
          </button>
          <button
            className="round send"
            disabled={!draft.trim()}
            aria-label="Send"
          >
            <ArrowUp />
          </button>
        </fieldset>
      </form>
      {sourcesOpen && (
        <div className="sources">
          <Plug /> <span>Connect your data sources to Grove</span>
          <div aria-hidden="true">
            <Snowflake />
            <Database />
            <Cloud />
            <Server />
            <Layers />
            <Cloud />
          </div>
          <button
            type="button"
            aria-label="Dismiss sources"
            onClick={() => setSources(false)}
          >
            <X />
          </button>
        </div>
      )}
    </div>
  );
}
