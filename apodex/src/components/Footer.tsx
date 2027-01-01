import { ArrowUpRight, Mail } from "lucide-react";
import { footer } from "../content/site";
import { MountainMark, Sparkle } from "./Logo";

/** Social icons drawn inline to avoid brand package dependencies. */
function SocialIcon({ name }: { name: string }) {
  const props = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true };
  switch (name) {
    case "X":
      return (
        <svg {...props}>
          <path d="M4 4 L20 20 M20 4 L4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 10.5 V17 M8 7.5 V7.6 M12 17 V13.2 C12 11.4 16 11.2 16 13.4 V17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Discord":
      return (
        <svg {...props}>
          <path d="M5 6.5 C8 5 10 4.8 12 4.8 C14 4.8 16 5 19 6.5 C20.5 10 20.8 13.5 20.3 17 C18.4 18.4 16.5 19 15 19.2 L14.2 17.6 C13 17.9 11 17.9 9.8 17.6 L9 19.2 C7.5 19 5.6 18.4 3.7 17 C3.2 13.5 3.5 10 5 6.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="9.2" cy="12.4" r="1.1" fill="currentColor" />
          <circle cx="14.8" cy="12.4" r="1.1" fill="currentColor" />
        </svg>
      );
    case "Github":
      return (
        <svg {...props}>
          <path d="M12 3.5 C7.3 3.5 3.5 7.3 3.5 12 C3.5 15.7 5.9 18.9 9.3 20 C9.8 20.1 10 19.8 10 19.5 V17.4 C7.5 17.9 6.9 16.4 6.9 16.4 C6.5 15.4 5.8 15 5.8 15 C4.9 14.4 5.9 14.4 5.9 14.4 C7 14.5 7.6 15.5 7.6 15.5 C8.5 17 9.9 16.6 10.5 16.3 C10.6 15.6 10.9 15.2 11.2 14.9 C8.9 14.7 7.5 13.9 7.5 11.6 C7.5 10.9 7.8 10.3 8.2 9.8 C8.1 9.5 7.9 8.7 8.3 7.7 C8.3 7.7 9.1 7.4 10 8.6 C10.8 8.4 11.2 8.3 12 8.3 C12.8 8.3 13.2 8.4 14 8.6 C14.9 7.4 15.7 7.7 15.7 7.7 C16.1 8.7 15.9 9.5 15.8 9.8 C16.2 10.3 16.5 10.9 16.5 11.6 C16.5 13.9 15.1 14.7 12.8 14.9 C13.2 15.3 13.5 15.9 13.5 16.8 V19.5 C13.5 19.8 13.7 20.1 14.2 20 C17.6 18.9 20.5 15.7 20.5 12 C20.5 7.3 16.7 3.5 12 3.5 Z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">
            <MountainMark size={34} />
            <span className="footer-logo-name">Apodex</span>
          </span>
          <p className="footer-tagline">{footer.tagline}</p>
          {footer.brandLinks.map((label) => (
            <a key={label} href="#/" className="footer-brand-link">
              {label}
              {label === "Contact Us" && <Mail size={13} aria-hidden="true" />}
            </a>
          ))}
        </div>
        {footer.columns.map((column) => (
          <div key={column.heading} className="footer-column">
            <h3 className="footer-heading">{column.heading}</h3>
            {column.links.map((link) => (
              <a key={link.label} href="#/" className="footer-link">
                {link.label}
                {link.external && <ArrowUpRight size={12} aria-hidden="true" />}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">
          {footer.copyright}
          <Sparkle size={13} aria-hidden="true" />
        </p>
        <div className="footer-socials">
          {footer.socials.map((name) => (
            <a key={name} href="#/" className="footer-social" aria-label={name}>
              <SocialIcon name={name} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
