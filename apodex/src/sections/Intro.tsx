import { intro } from "../content/site";
import { Reveal } from "../components/Reveal";
import { Particles } from "../components/Particles";
import { Flower } from "../components/Scenes";

export function Intro() {
  return (
    <section className="section section-light intro">
      <Particles seed={11} count={70} className="intro-particles" />
      <div className="section-grid">
        <Reveal className="intro-left">
          <h2 className="section-heading">{intro.heading}</h2>
          <div className="intro-flower" aria-hidden="true">
            <Flower className="intro-flower-art" />
          </div>
        </Reveal>
        <div className="intro-right">
          {intro.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className="section-body intro-paragraph">{paragraph}</p>
            </Reveal>
          ))}
          <div className="intro-disciplines">
            {intro.disciplines.map((discipline, i) => (
              <Reveal key={discipline} delay={i * 60}>
                <p className="intro-discipline">{discipline}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p className="section-body intro-paragraph intro-closing">{intro.closingParagraph}</p>
          </Reveal>
        </div>
      </div>
      <div className="intro-stats">
        {intro.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80} className="intro-stat">
            <p className="intro-stat-value">{stat.value}</p>
            <p className="intro-stat-label">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
