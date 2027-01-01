/** Apodex brand marks drawn as inline SVG: mountain peaks, sparkle star, wordmarks. */

export function MountainMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 24 L12 8 L17 17 L21 11 L29 24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 2 L17.4 5.2 L20.6 6.6 L17.4 8 L16 11.2 L14.6 8 L11.4 6.6 L14.6 5.2 Z" fill="currentColor" />
    </svg>
  );
}

export function Sparkle({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1 L13.8 8.2 L21 10 L13.8 11.8 L12 19 L10.2 11.8 L3 10 L10.2 8.2 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`wordmark ${className ?? ""}`}>
      <MountainMark size={30} className="wordmark-mark" />
      <span className="wordmark-text">
        <span className="wordmark-name">Apodex</span>
        <span className="wordmark-tag">
          Discoverative <em>Intelligence</em>
        </span>
      </span>
    </span>
  );
}

/** The "Apodex Flash" lockup: white serif Apodex + gradient serif Flash. */
export function FlashLockup({ size = "large" }: { size?: "large" | "small" }) {
  return (
    <span className={`flash-lockup flash-lockup-${size}`}>
      <MountainMark size={size === "large" ? 52 : 30} className="flash-lockup-mark" />
      <span className="flash-lockup-apodex">Apodex</span>
      <span className="flash-lockup-flash">Flash</span>
    </span>
  );
}

/** Small monogram icons used under chart bars, one per model family. */
export function ModelIcon({ model, size = 22 }: { model: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };
  switch (model) {
    case "apodex":
      return (
        <svg {...common}>
          <path
            d="M3 19 L9.5 6 L13 13 L15.5 8.5 L21 19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 1.5 L13 4 L15.5 5 L13 6 L12 8.5 L11 6 L8.5 5 L11 4 Z" fill="currentColor" />
        </svg>
      );
    case "deepseek":
      return (
        <svg {...common}>
          <path
            d="M2.5 13.5 C2.5 9 6 6 10 6 C13 6 15 7.5 16.5 9.5 C18.5 9 20.5 10 21.5 12 C20.5 11.4 19.4 11.3 18.6 11.6 C18.8 15.6 15.6 18.5 11 18.5 C6.6 18.5 3.4 16.4 2.5 13.5 Z"
            fill="currentColor"
          />
          <circle cx="17.8" cy="13.4" r="0.9" fill="#fff" />
        </svg>
      );
    case "amazon":
      return (
        <svg {...common}>
          <path
            d="M5 7 L12 17 L19 7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 19.5 C8 22 16 22 20 19.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M20 19.5 L17.6 18.4 M20 19.5 L18.2 21.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "mistral":
      return (
        <svg {...common}>
          <path d="M3 18 L3 9 L7 13 L7 6 L11 11 L11 4 L15 10 L15 6 L19 12 L19 8 L21 18 Z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" fill="currentColor" />
        </svg>
      );
  }
}
