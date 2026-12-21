export function ProgressBar(props: { value: number; color?: string; track?: string }) {
  const ratio = () => String(Math.max(0, Math.min(1, props.value / 100)));

  return (
    <div
      class="t-progress"
      style={{
        "--value": ratio(),
        "--progress-h": "8px",
        background: props.track ?? "rgba(255,255,255,0.18)",
      }}
    >
      <div class="t-progress-fill" style={{ background: props.color ?? "#fff" }} />
    </div>
  );
}
