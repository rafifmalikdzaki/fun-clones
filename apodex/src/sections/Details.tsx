import { specs, pricing, evidence } from "../content/site";
import { Reveal } from "../components/Reveal";
import { Particles } from "../components/Particles";
import { FlashLockup } from "../components/Logo";

export function Specs() {
  return (
    <section className="section section-light specs">
      <Particles seed={23} count={60} className="specs-particles" />
      <Reveal>
        <h2 className="section-heading specs-heading">{specs.heading}</h2>
      </Reveal>
      <Reveal className="specs-table-wrap" delay={100}>
        <table className="specs-table">
          <tbody>
            {specs.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {row.isModel ? <FlashLockup size="small" /> : row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="section section-light pricing">
      <div className="section-grid">
        <Reveal>
          <h2 className="section-heading">{pricing.heading}</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="section-body">{pricing.body}</p>
        </Reveal>
      </div>
      <div className="pricing-rates">
        {pricing.rates.map((rate, i) => (
          <Reveal key={rate.label} delay={i * 80} className="pricing-rate">
            <p className="pricing-rate-value">{rate.value}</p>
            <p className="pricing-rate-label">{rate.label}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <p className="pricing-footnote">{pricing.footnote}</p>
      </Reveal>
    </section>
  );
}

export function Evidence() {
  return (
    <section className="section section-light evidence">
      <div className="section-grid">
        <Reveal>
          <h2 className="section-heading">{evidence.heading}</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="section-body section-body-quote">{evidence.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
