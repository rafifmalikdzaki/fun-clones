import { useState } from "react";
import { traces, about } from "../content/site";
import { Reveal } from "../components/Reveal";
import { TracesWave } from "../components/Scenes";
import { CapabilityIcon } from "../components/CapabilityIcon";

/**
 * TRACES capability selector, matching the original page's interaction:
 * the six title letters ARE the buttons. Default state shows all letters
 * bright with the intro paragraph; hovering a letter dims the others and
 * swaps in that capability's panel; clicking pins the selection
 * (aria-pressed). Leaving the widget returns to the default unless pinned.
 */
export function Traces() {
  const [pinned, setPinned] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? pinned;
  const capability = active !== null ? traces.capabilities[active] : null;

  return (
    <section className="section section-dark traces">
      <div className="section-grid">
        <Reveal>
          <h2 className="section-heading section-heading-invert">{traces.heading}</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="section-body section-body-invert">{traces.body}</p>
        </Reveal>
      </div>
      <Reveal className="traces-card" delay={120}>
        <TracesWave />
        <div
          className="traces-card-content"
          onPointerLeave={() => setHovered(null)}
        >
          <p className="traces-eyebrow">{traces.eyebrow}</p>
          <div
            className={`traces-glyphs ${active !== null ? "traces-glyphs-active" : ""}`}
            role="group"
            aria-label="TRACES capabilities"
          >
            {traces.capabilities.map((cap, i) => (
              <button
                key={cap.glyph}
                type="button"
                className={`traces-glyph ${active === i ? "traces-glyph-selected" : ""}`}
                aria-label={`${cap.glyph} — ${cap.name}`}
                aria-pressed={pinned === i}
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onClick={() => setPinned(pinned === i ? null : i)}
              >
                {cap.glyph}
              </button>
            ))}
          </div>
          <div className="traces-panel" key={capability ? capability.glyph : "default"}>
            {capability ? (
              <div className="traces-capability">
                <span className="traces-capability-icon">
                  <CapabilityIcon icon={capability.icon} size={26} />
                </span>
                <div className="traces-capability-text">
                  <p className="traces-capability-name">
                    <span className="traces-capability-diamond" aria-hidden="true">
                      ◆
                    </span>{" "}
                    {capability.name}
                    <span className="traces-capability-line" aria-hidden="true" />
                  </p>
                  <p className="traces-capability-description">{capability.description}</p>
                </div>
              </div>
            ) : (
              <p className="traces-card-body">{traces.cardBody}</p>
            )}
          </div>
        </div>
      </Reveal>
      <Reveal className="traces-actions" delay={160}>
        <p className="section-body section-body-invert traces-actions-note">
          {traces.actionsNote}
        </p>
        <a className="pill pill-blue" href="#/">
          {traces.cta}
        </a>
      </Reveal>
    </section>
  );
}

export function About() {
  return (
    <section className="section section-light about">
      <div className="section-grid">
        <Reveal>
          <h2 className="section-heading">{about.heading}</h2>
        </Reveal>
        <div>
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="section-body section-body-quote">{paragraph}</p>
            </Reveal>
          ))}
          <Reveal delay={160}>
            <a className="pill pill-outline" href="#/">
              {about.cta}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
