import { hero } from "../content/site";
import { FlashLockup } from "../components/Logo";
import { Aurora, Starfield } from "../components/Scenes";
import { Reveal } from "../components/Reveal";

export function Hero() {
  return (
    <>
      <section className="hero">
        <Starfield className="hero-starfield" />
        <div className="hero-inner">
          <Reveal>
            <FlashLockup size="large" />
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero-headline">
              {hero.headline.map((line) => (
                <span key={line} className="hero-headline-line">
                  {line}{" "}
                </span>
              ))}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero-subhead">{hero.subhead}</p>
          </Reveal>
          <Reveal delay={240}>
            <p className="hero-body">{hero.body}</p>
          </Reveal>
          <Reveal delay={320}>
            <div className="hero-actions">
              <a className="pill pill-blue" href="#/">
                {hero.primaryCta}
              </a>
              <a className="pill pill-white" href="#/">
                {hero.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <Aurora />
    </>
  );
}
