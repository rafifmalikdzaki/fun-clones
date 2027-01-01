import { availability, preFooter } from "../content/site";
import { Reveal } from "../components/Reveal";
import { Particles } from "../components/Particles";
import { Faq } from "../components/Faq";
import { FlashLockup } from "../components/Logo";
import { NightMountains, RidgeCard } from "../components/Scenes";

export function Availability() {
  return (
    <section className="section section-light availability">
      <Particles seed={59} count={60} className="availability-particles" />
      <div className="section-grid">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-highlight">{availability.eyebrow}</span>
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="section-heading">{availability.heading}</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-body">{availability.body}</p>
          </Reveal>
          <Reveal delay={180}>
            <div className="availability-actions">
              <a className="pill pill-dark" href="#/">
                {availability.ctas[0]}
              </a>
              <a className="pill pill-outline" href="#/">
                {availability.ctas[1]}
              </a>
              <a className="pill pill-outline" href="#/">
                {availability.ctas[2]}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={140}>
          <RidgeCard />
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section section-light faq-section">
      <Particles seed={67} count={50} className="faq-particles" />
      <Reveal>
        <h2 className="section-heading faq-heading">FAQs</h2>
      </Reveal>
      <Reveal delay={100}>
        <Faq />
      </Reveal>
    </section>
  );
}

export function PreFooter() {
  return (
    <section className="prefooter">
      <NightMountains />
      <div className="prefooter-content">
        <Reveal>
          <FlashLockup size="large" />
        </Reveal>
        <Reveal delay={80}>
          <p className="prefooter-tagline">
            {preFooter.tagline.map((line) => (
              <span key={line} className="prefooter-tagline-line">
                {line}{" "}
              </span>
            ))}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <a className="pill pill-blue" href="#/">
            {preFooter.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
