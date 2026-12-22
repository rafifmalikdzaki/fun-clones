export function Vdp() {
  return (
    <article class="wrap page-hero prose">
      <h1>Vulnerability disclosure policy</h1>
      <p>Teams run their models, data, and customer traffic on Baseten. If you find a vulnerability in Baseten, report it to security@baseten.co.</p>
      <h2>Summary</h2>
      <p>Acknowledgment within 2 business days. Good-faith research under the live policy is authorized. Coordinated disclosure is 90 days by default. There is no cash bounty today.</p>
      <h2>Scope</h2>
      <p>In-scope assets include baseten.co properties, published container images, and open-source software Baseten maintains. Other customers’ deployments and data are out of scope.</p>
      <p>This clone summarizes the public policy. Use the live VDP before testing anything.</p>
    </article>
  );
}

export function Thanks() {
  return (
    <article class="wrap page-hero prose">
      <h1>Security researcher acknowledgments</h1>
      <p>Thank you to the researchers who have reported security issues and helped keep Baseten and our customers safe.</p>
      <p>No researchers have been credited yet.</p>
    </article>
  );
}
