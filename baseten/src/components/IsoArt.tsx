import { IsoCanvas, type IsoVariant } from "./IsoCanvas";

export function IsoArt(props: { variant?: IsoVariant; seed?: number; class?: string }) {
  return (
    <div class={`iso-stage ${props.class ?? ""}`} aria-hidden="true">
      <IsoCanvas variant={props.variant ?? "hero"} seed={props.seed} />
    </div>
  );
}
