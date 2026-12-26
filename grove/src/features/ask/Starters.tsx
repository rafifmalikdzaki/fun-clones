import { BadgeCheck, ChartColumn, Search, Shield } from "lucide-react";
import { useState } from "react";

const suggestions = [
  [ChartColumn, "Explain latency spike"],
  [BadgeCheck, "Compare models"],
  [Shield, "Summarize audit log"],
  [Search, "Find PII documents"],
] as const;

const templates = [
  [
    "Weekly model report",
    "Usage, cost, and incidents on one page",
    "Write a weekly model report covering usage, cost, and incidents.",
  ],
  [
    "Incident review",
    "Find root cause of failed deploys, step by step",
    "Review the last failed deployment and explain the root cause step by step.",
  ],
  [
    "Latency breakdown",
    "Trace changes in response time",
    "Explain the latency spike and suggest ways to reduce it.",
  ],
  [
    "Access review",
    "Inspect recent permission changes",
    "Summarize access changes in the audit log.",
  ],
];

export function Welcome({ name }: { name: string }) {
  return (
    <div className="welcome">
      <svg viewBox="0 0 30 30" aria-hidden="true">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 15 15)`}
            d="M.5 15Q1 3 13 .5Q6 5 7.5 15Z"
          />
        ))}
      </svg>
      <h1>Ask about your models, {name}.</h1>
      <p>
        Grove answers from your models and data. Nothing leaves your servers.
      </p>
    </div>
  );
}

type Picker = { pick: (text: string) => void };

export function Suggestions({ pick }: Picker) {
  return (
    <div className="suggestions">
      {suggestions.map(([Icon, text]) => (
        <button key={text} onClick={() => pick(text)}>
          <Icon />
          {text}
        </button>
      ))}
    </div>
  );
}

function Illustration({ report }: { report: boolean }) {
  return (
    <svg className="illustration" viewBox="0 0 110 70" aria-hidden="true">
      <rect width="105" height="82" x="6" y="4" rx="7" fill="white" />
      <rect
        x="14"
        y="11"
        width="10"
        height="10"
        rx="3"
        fill={report ? "#9182ff" : "#dff670"}
      />
      <rect
        x="29"
        y="14"
        width="35"
        height="4"
        rx="2"
        fill={report ? "#e5e2f6" : "#e6eadf"}
      />
      {report ? (
        <>
          <circle cx="19" cy="16" r="2" fill="white" />
          <path fill="#f2eef4" d="M94 10l6 7-6 6-6-6Z" />
          {[13, 19, 16, 25, 32, 20].map((height, i) => (
            <rect
              key={i}
              x={15 + i * 14}
              y={61 - height}
              height={height}
              width="8.5"
              rx="2"
              fill={i === 4 ? "#9182ff" : "#f0f0f3"}
            />
          ))}
        </>
      ) : (
        <>
          <path d="M18 14l-2 2 2 2m2-4 2 2-2 2" fill="none" stroke="#343434" />
          {["#39bc7d", "#f6a11f", "#ef3057"].map((color, i) => (
            <g key={color}>
              <circle cx="17" cy={34 + 11 * i} r="2.3" fill={color} />
              <rect
                x="24"
                y={32 + 11 * i}
                width={[50, 61, 45][i]}
                height="4"
                rx="2"
                fill="#f0f0f3"
              />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function Templates({ pick }: Picker) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="templates">
      <div>
        Start from a template
        <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? "Show less" : "See all"}
        </button>
      </div>
      {templates
        .slice(0, expanded ? templates.length : 2)
        .map(([title, description, prompt], index) => (
          <button key={title} onClick={() => pick(prompt)}>
            <strong>{title}</strong>
            <span>{description}</span>
            <Illustration report={index % 2 === 0} />
          </button>
        ))}
    </section>
  );
}
