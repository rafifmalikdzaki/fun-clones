import { createSignal, onSettled, Show } from "solid-js";
import {
  getGrainCount,
  getGrainRadius,
  getMode,
  MAX_GRAINS,
  MAX_RADIUS,
  MIN_GRAINS,
  MIN_RADIUS,
  setGrainAmount,
  setGrainSize,
  setMode,
  START_GRAINS,
  type SplashMode,
} from "./start";

export default function App() {
  const [mode, setLocalMode] = createSignal<SplashMode>(getMode());
  const [count, setCount] = createSignal(getGrainCount() || START_GRAINS);
  const [radius, setRadius] = createSignal(getGrainRadius());

  const sync = () => {
    setLocalMode(getMode());
    setCount(getGrainCount());
    setRadius(getGrainRadius());
  };

  onSettled(() => {
    window.addEventListener("grainflow-change", sync);
    sync();
    return () => window.removeEventListener("grainflow-change", sync);
  });

  const choose = (next: SplashMode) => {
    setMode(next);
    setLocalMode(next);
  };

  return (
    <>
      <div id="mode-toggle" class="mode-toggle" role="tablist" aria-label="Animation mode">
        <button
          type="button"
          data-mode="grain"
          aria-pressed={mode() === "grain" ? "true" : "false"}
          onClick={() => choose("grain")}
        >
          Grain flow
        </button>
        <button
          type="button"
          data-mode="strings"
          aria-pressed={mode() === "strings" ? "true" : "false"}
          onClick={() => choose("strings")}
        >
          Strings
        </button>
        <button
          type="button"
          data-mode="fluid"
          aria-pressed={mode() === "fluid" ? "true" : "false"}
          onClick={() => choose("fluid")}
        >
          Fluid
        </button>
      </div>
      <Show when={mode() === "grain"}>
        <div class="grain-controls">
          <label>
            Count
            <input
              type="range"
              min={MIN_GRAINS}
              max={MAX_GRAINS}
              step="10"
              value={count()}
              onInput={(event) => {
                const next = Number(event.currentTarget.value);
                setGrainAmount(next);
                setCount(getGrainCount());
              }}
            />
            <span>{count()}</span>
          </label>
          <label>
            Size
            <input
              type="range"
              min={MIN_RADIUS}
              max={MAX_RADIUS}
              step="0.5"
              value={radius()}
              onInput={(event) => {
                const next = Number(event.currentTarget.value);
                setGrainSize(next);
                setRadius(getGrainRadius());
                setCount(getGrainCount());
              }}
            />
            <span>{radius().toFixed(1)}</span>
          </label>
        </div>
      </Show>
    </>
  );
}
