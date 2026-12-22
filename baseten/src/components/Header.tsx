import { useLocation } from "@solidjs/router";
import { A } from "./Link";
import { ChevronDown, ChevronRight } from "@lucide/solid";
import { For, Show, createEffect, createSignal } from "solid-js";
import { productMenu, resourceMenu } from "../content/nav";
import { Button } from "./Button";
import { IsoCanvas } from "./IsoCanvas";
import { Logo } from "./Logo";

function canHover(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function Header() {
  const location = useLocation();
  const [open, setOpen] = createSignal<"products" | "resources" | null>(null);
  const [mobile, setMobile] = createSignal(false);

  createEffect(
    () => location.pathname,
    () => {
      setOpen(null);
      setMobile(false);
    },
  );

  const toggle = (menu: "products" | "resources") => {
    setOpen((value) => (value === menu ? null : menu));
  };

  return (
    <header class="header">
      <div class="wrap header-inner">
        <A href="/" aria-label="Baseten home">
          <Logo />
        </A>
        <button class="mobile-toggle t-focus-ring" type="button" onClick={() => setMobile((value) => !value)}>
          Menu
        </button>
        <nav class={`nav ${mobile() ? "open" : ""}`} aria-label="Main navigation">
          <div
            class="nav-item"
            onMouseEnter={() => {
              if (canHover()) setOpen("products");
            }}
            onMouseLeave={() => {
              if (canHover()) setOpen((value) => (value === "products" ? null : value));
            }}
          >
            <button
              class="nav-btn t-focus-ring"
              type="button"
              aria-expanded={open() === "products" ? "true" : "false"}
              onClick={() => toggle("products")}
            >
              Products <ChevronDown size={14} />
            </button>
            <Show when={open() === "products"}>
              <div class="menu-panel products t-dropdown is-open" data-origin="top-left">
                <For each={productMenu}>
                  {(item, index) => (
                    <A class="product-tile t-learn" href={item.href}>
                      <IsoCanvas variant="tile" seed={index() + 2} />
                      <span>
                        <strong>{item.label}</strong>
                        <span>{item.blurb}</span>
                      </span>
                    </A>
                  )}
                </For>
              </div>
            </Show>
          </div>
          <A href="/security">Security</A>
          <A href="/research">Research</A>
          <div
            class="nav-item"
            onMouseEnter={() => {
              if (canHover()) setOpen("resources");
            }}
            onMouseLeave={() => {
              if (canHover()) setOpen((value) => (value === "resources" ? null : value));
            }}
          >
            <button
              class="nav-btn t-focus-ring"
              type="button"
              aria-expanded={open() === "resources" ? "true" : "false"}
              onClick={() => toggle("resources")}
            >
              Resources <ChevronDown size={14} />
            </button>
            <Show when={open() === "resources"}>
              <div class="menu-panel resources t-dropdown is-open" data-origin="top-center">
                <div>
                  <p class="kicker">Resources</p>
                  <div class="menu-grid">
                    <For each={resourceMenu}>
                      {(item) => (
                        <A class="menu-item t-learn" href={item.href}>
                          <strong>{item.label}</strong>
                          <ChevronRight size={14} />
                        </A>
                      )}
                    </For>
                  </div>
                </div>
                <div>
                  <p class="kicker">Featured</p>
                  <A href="/blog/the-building-blocks-of-the-open-frontier" class="featured-card">
                    <div class="featured-pills">
                      <span>Grid</span>
                      <span>Sandboxes</span>
                      <span>Loops</span>
                    </div>
                    The building blocks of the open frontier
                    <div class="muted" style={{ color: "#bbb", "margin-top": "8px" }}>Blog / News</div>
                  </A>
                </div>
              </div>
            </Show>
          </div>
          <A href="/resources/customers">Customers</A>
          <A href="/pricing">Pricing</A>
          <A href="/library">Models</A>
          <div class="nav-right">
            <A href="/docs">Docs</A>
            <A href="/login" class="login-chip">Log in</A>
            <Button href="/login" chevron={false}>Get started</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
