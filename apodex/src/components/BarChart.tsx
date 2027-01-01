import type { Chart } from "../content/site";
import { useInView } from "../hooks/useInView";
import { ModelIcon } from "./Logo";

/**
 * Vertical bar chart matching the original page: model-consistent bar colors
 * (teal DeepSeek, tan Amazon, pink Mistral, blue-to-purple gradient Apodex),
 * value labels inside the bar tops, monogram + rotated name below each bar.
 * Bars grow from zero when the chart scrolls into view; the observer lifecycle
 * comes from the shared useInView hook.
 */
export function BarChart({ chart }: { chart: Chart }) {
  const { ref, inView } = useInView<HTMLElement>(0.25);
  const max = Math.max(...chart.bars.map((b) => b.value));

  return (
    <figure className="chart" ref={ref} aria-label={`${chart.title} bar chart`}>
      <figcaption className="chart-title">{chart.title}</figcaption>
      {/* horizontally scrollable on narrow screens; explicit tabindex + role
          so keyboard and screen-reader users get a labeled scroll region
          (Chrome focuses scrollers on its own; Firefox/Safari do not) */}
      <div
        className="chart-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${chart.title} chart, scrollable`}
      >
        <div className={`chart-plot ${inView ? "chart-shown" : ""}`}>
          <div className="chart-grid" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          {chart.bars.map((bar, i) => (
            <div key={bar.name} className="chart-col">
              <div className="chart-bar-area">
                <div
                  className={`chart-bar chart-bar-${bar.model}`}
                  style={{
                    height: inView ? `${Math.max((bar.value / max) * 100, 2)}%` : "0%",
                    transitionDelay: `${i * 70}ms`,
                  }}
                >
                  <span className="chart-value">{bar.display}</span>
                </div>
              </div>
              <div className="chart-model">
                <ModelIcon model={bar.model} size={20} />
                <span className="chart-name">{bar.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
