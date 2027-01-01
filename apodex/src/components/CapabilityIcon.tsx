import type { CapabilityIcon } from "../content/site";

/**
 * Capability icons for the TRACES glyph selector, reproduced from the
 * original page's inline SVGs (24×24, stroke-based, currentColor).
 */
export function CapabilityIcon({ icon, size = 26 }: { icon: CapabilityIcon; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (icon) {
    case "tools":
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "repair":
      return (
        <svg {...common}>
          <path d="M21 12a9 9 0 1 1-3.5-7.1" />
          <path d="M21 4.5V10h-5.5" />
        </svg>
      );
    case "alternatives":
      return (
        <svg {...common}>
          <circle cx="4.5" cy="12" r="1.8" />
          <circle cx="19.5" cy="5" r="1.8" />
          <circle cx="19.5" cy="12" r="1.8" />
          <circle cx="19.5" cy="19" r="1.8" />
          <path d="M6.3 12h3.4" />
          <path d="M9.7 12 17.7 5.6" />
          <path d="M9.7 12h8" />
          <path d="M9.7 12 17.7 18.4" />
        </svg>
      );
    case "coherence":
      return (
        <svg {...common}>
          <rect x="1.75" y="9" width="8.5" height="6" rx="3" />
          <rect x="7.75" y="9" width="8.5" height="6" rx="3" />
          <rect x="13.75" y="9" width="8.5" height="6" rx="3" />
        </svg>
      );
    case "evidence":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 5.5 5.5" />
          <path d="M7.6 11.6v-1.4M10 11.6V7.4M12.4 11.6V9.2" />
        </svg>
      );
    case "scope":
      return (
        <svg {...common}>
          <path d="M8 3.5H5.5A1.5 1.5 0 0 0 4 5v14a1.5 1.5 0 0 0 1.5 1.5H8" />
          <path d="M16 3.5h2.5A1.5 1.5 0 0 1 20 5v14a1.5 1.5 0 0 1-1.5 1.5H16" />
          <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
