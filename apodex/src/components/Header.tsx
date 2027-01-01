import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { nav } from "../content/site";
import { useTheme } from "../app/theme";
import { Wordmark } from "./Logo";

export function Header() {
  const { theme, toggle } = useTheme();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu, mobileOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="site-header-brand" href="#/" aria-label="Apodex home">
        <Wordmark />
      </a>
      <nav className="site-header-nav" aria-label="Primary">
        {nav.map((item) => (
          <div
            key={item.label}
            className="nav-item"
            onPointerEnter={() => setOpenMenu(item.label)}
            onPointerLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              className="nav-trigger"
              aria-expanded={openMenu === item.label}
              onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
            >
              {item.label}
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {openMenu === item.label && item.columns && (
              <div className="nav-dropdown" role="menu">
                {item.columns.map((column) => (
                  <div key={column.heading} className="nav-column">
                    <p className="nav-column-heading">{column.heading}</p>
                    {column.links.map((link) => (
                      <a key={link.label} href="#/" className="nav-link" role="menuitem">
                        {link.label}
                        {link.external && <ArrowUpRight size={12} aria-hidden="true" />}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      <div className="site-header-actions">
        <a className="pill pill-dark pill-small header-signin" href="#/">
          Sign in
        </a>
        <button
          type="button"
          className="theme-toggle"
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          onClick={toggle}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {nav.map((item) => (
            <div key={item.label} className="mobile-menu-group">
              <p className="mobile-menu-label">{item.label}</p>
              {item.columns?.map((column) => (
                <div key={column.heading} className="mobile-menu-column">
                  <p className="nav-column-heading">{column.heading}</p>
                  {column.links.map((link) => (
                    <a
                      key={link.label}
                      href="#/"
                      className="nav-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={12} aria-hidden="true" />}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          ))}
          <a className="pill pill-dark mobile-menu-signin" href="#/" onClick={() => setMobileOpen(false)}>
            Sign in
          </a>
        </nav>
      )}
    </header>
  );
}
