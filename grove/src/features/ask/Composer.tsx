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
import { spaces } from "./Sidebar";

function Picker({
  label,
  value,
  options,
  change,
  icon: Icon,
}: {
  label: string;
  value: string;
  options: string[];
  change: (value: string) => void;
  icon: LucideIcon;
}) {
  return (
    <label className="picker">
      <Icon />
      {value}
      {value === "Legal docs" && <span>48,210</span>}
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
};

export function Composer({
  input,
  draft,
  edit,
  context,
  update,
  submit,
  pending,
}: Props) {
  const [sources, setSources] = useState(true);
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
        <fieldset disabled={pending}>
          <button className="round" disabled title="Attachments unavailable">
            <Plus />
          </button>
          <i />
          <Picker
            icon={Box}
            label="Model"
            options={["claims-assist", "claims-lite", "grove-pro"]}
            value={context.model}
            change={(model) => update({ ...context, model })}
          />
          <Picker
            icon={Database}
            label="Knowledge base"
            options={["Legal docs", "Policy library", "Support tickets"]}
            value={context.source}
            change={(source) => update({ ...context, source })}
          />
          <Picker
            icon={ChartPie}
            label="Environment"
            options={spaces}
            value={context.space}
            change={(space) => update({ ...context, space })}
          />
          <button disabled title="Microphone unavailable">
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
      {sources && (
        <div className="sources">
          <Plug />{" "}
          <span title="Preview only — integrations unavailable">
            Connect your data sources to Grove
          </span>
          <div aria-hidden="true">
            <Snowflake />
            <Database />
            <Cloud />
            <Server />
            <Layers />
            <Cloud />
          </div>
          <button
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
