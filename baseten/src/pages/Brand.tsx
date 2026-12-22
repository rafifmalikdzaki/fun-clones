import { For, createSignal } from "solid-js";

const swatches = [
  { name: "White green", hex: "#ECF6EA", ink: "#000" },
  { name: "Light green", hex: "#D7FACE", ink: "#000" },
  { name: "Green", hex: "#19E76E", ink: "#000" },
  { name: "Dark green", hex: "#009735", ink: "#fff" },
  { name: "Black green", hex: "#213026", ink: "#fff" },
  { name: "Pink", hex: "#FFA9FD", ink: "#000" },
  { name: "Blue", hex: "#3DA6FF", ink: "#000" },
  { name: "Gold", hex: "#FFBE4D", ink: "#000" },
  { name: "Purple", hex: "#A159E8", ink: "#fff" },
  { name: "Black", hex: "#000000", ink: "#fff" },
  { name: "White", hex: "#FFFFFF", ink: "#000" },
];

export default function Brand() {
  const [copied, setCopied] = createSignal("");

  return (
    <>
      <section class="wrap page-hero">
        <h1>Brand guidelines</h1>
        <p class="lede">Resources for maintaining a consistent and cohesive Baseten brand. For media or press inquiries, please contact press@baseten.co.</p>
      </section>
      <section class="wrap section">
        <h2>Color</h2>
        <p class="muted">Select a swatch to copy its HEX value. {copied() ? `Copied ${copied()}` : ""}</p>
        <div class="swatch-grid">
          <For each={swatches}>
            {(swatch) => (
              <button
                class="swatch t-focus-ring"
                type="button"
                style={{ background: swatch.hex, color: swatch.ink }}
                onClick={async () => {
                  await navigator.clipboard.writeText(swatch.hex);
                  setCopied(swatch.hex);
                }}
              >
                {swatch.name}
                <br />
                {swatch.hex}
              </button>
            )}
          </For>
        </div>
      </section>
      <section class="wrap section">
        <h2>Typography</h2>
        <p class="lede">Use Beausite Classic for headlines and body copy. Reserve Geist Mono for labels, data, and technical details.</p>
        <p>This clone uses Schibsted Grotesk as the closest available open grotesque, then matches size, weight, and tracking from the live pages.</p>
      </section>
    </>
  );
}
