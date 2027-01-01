import type { CSSProperties } from "react";
import { features, reproduce } from "../content/site";
import { Reveal } from "../components/Reveal";
import { Particles } from "../components/Particles";
import { Butterfly } from "../components/Scenes";
import { useStackFan } from "../hooks/useStackFan";

/**
 * Feature cards stack as you scroll. The deck is a tall scroll range; inside
 * it a single sticky "fan" viewport pins while useStackFan slides each card
 * in from the bottom edge of the screen into its slot — one title-strip below
 * the previous card — and scales covered cards down slightly, so the formed
 * stack reads as a physical deck like the original page. When the range ends
 * the whole fan scrolls away as one unit.
 *
 * With reduced motion the hook stays inert and CSS renders the cards as a
 * plain static list.
 */
export function Features() {
  const deckRef = useStackFan<HTMLDivElement>();

  return (
    <section className="section section-light features">
      <Particles seed={31} count={110} className="features-particles-left" />
      <div className="section-grid">
        <div className="features-left" aria-hidden="true" />
        <div className="features-right">
          <Reveal>
            <h2 className="section-heading">{features.heading}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="section-body features-body">{features.body}</p>
          </Reveal>
          <div className="features-deck" ref={deckRef}>
            <div className="features-fan">
              {features.cards.map((card, i) => (
                <div
                  key={card.title}
                  className="feature-card"
                  style={{ "--i": i } as CSSProperties}
                >
                  <h3 className="feature-card-title">{card.title}</h3>
                  <p className="feature-card-body">{card.body}</p>
                </div>
              ))}
              <Butterfly className="features-butterfly" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Reproduce() {
  return (
    <section className="section reproduce">
      <div className="section-grid">
        <Reveal>
          <h2 className="section-heading">{reproduce.heading}</h2>
        </Reveal>
        <div>
          {reproduce.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="section-body section-body-quote">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
