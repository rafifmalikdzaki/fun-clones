// @vitest-environment jsdom
import { RouterProvider } from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { router } from "./router";

window.scrollTo = () => {};

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "#/";
  delete document.documentElement.dataset.theme;
});

afterEach(() => {
  cleanup();
});

function renderApp() {
  return render(<RouterProvider router={router} />);
}

describe("flash page", () => {
  it("renders the hero, benchmarks, pricing and FAQ headings", async () => {
    renderApp();
    expect(
      await screen.findByRole("heading", {
        name: /Built in Silicon Valley\.\s*Built for Discovery\./,
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", { name: "Fewer parameters. Competitive performance." }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", { name: "Pricing and Availability" }),
    ).toBeDefined();
    expect(screen.getByRole("heading", { name: "FAQs" })).toBeDefined();
  });

  it("renders all six chart titles and the highlighted Apodex table row", async () => {
    renderApp();
    await screen.findByRole("heading", { name: /Built in Silicon Valley/ });
    for (const title of [
      "FrontierPhysics",
      "Terminal-Bench 4.1",
      "Terminal-Bench-Science 0.1",
      "AutomationBench",
      "FrontierCode 2.0",
      "AA Index",
    ]) {
      expect(screen.getByRole("figure", { name: `${title} bar chart` })).toBeDefined();
    }
    const apodexCell = screen.getByRole("rowheader", { name: "Apodex Flash 1.0 (pre-RL)" });
    expect(apodexCell.closest("tr")?.className).toContain("compare-row-highlight");
  });

  it("toggles the theme from the header button and persists it", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole("heading", { name: /Built in Silicon Valley/ });
    const toggle = screen.getByRole("button", { name: "Switch to dark mode" });
    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("apodex.theme.v1")).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toBeDefined();
  });

  it("opens a nav dropdown on hover and closes it with Escape", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole("heading", { name: /Built in Silicon Valley/ });
    const trigger = screen.getByRole("button", { name: "Solutions" });
    await user.hover(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Apodex TRACES")).toBeDefined();
    await user.keyboard("{Escape}");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("previews a TRACES capability on glyph hover and pins it on click", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole("heading", { name: /Built in Silicon Valley/ });
    const glyph = screen.getByRole("button", { name: "E — Evidence" });
    expect(glyph.getAttribute("aria-pressed")).toBe("false");
    // default state shows the intro paragraph
    expect(screen.getByText(/evaluates foundation models and agentic harnesses/)).toBeDefined();

    await user.hover(glyph);
    expect(screen.getByText(/Grounding every conclusion/)).toBeDefined();
    expect(glyph.getAttribute("aria-pressed")).toBe("false");

    await user.click(glyph);
    expect(glyph.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/Grounding every conclusion/)).toBeDefined();
  });
});
