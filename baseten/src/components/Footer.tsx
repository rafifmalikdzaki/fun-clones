import { A } from "./Link";
import { For } from "solid-js";
import { footerColumns } from "../content/nav";

function Mark(props: { label: string }) {
  return (
    <span class="badge">
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" />
        <path d="M5 9.2 L7.6 11.6 L13 6.4" fill="none" stroke="currentColor" stroke-width="1.4" />
      </svg>
      {props.label}
    </span>
  );
}

export function Footer() {
  return (
    <footer class="footer">
      <div class="wrap">
        <nav class="footer-grid" aria-label="Footer">
          <For each={footerColumns}>
            {(column) => (
              <div>
                <h2>{column.title}</h2>
                <ul>
                  <For each={column.links}>
                    {(link) => (
                      <li>
                        <A href={link.href}>{link.label}</A>
                      </li>
                    )}
                  </For>
                </ul>
              </div>
            )}
          </For>
        </nav>
        <div class="footer-lower">
          <A href="/status">All systems normal</A>
          <div class="footer-badges">
            <Mark label="SOC 2 Type II" />
            <Mark label="HIPAA" />
          </div>
          <div class="footer-social">
            <A href="/github">GitHub</A>
            <A href="/linkedin">LinkedIn</A>
            <A href="/x">X</A>
          </div>
        </div>
        <div class="wordmark">baseten</div>
        <div class="footer-base">
          <span>The open frontier is built on Baseten</span>
          <span>© 2026 Baseten</span>
        </div>
      </div>
    </footer>
  );
}
