// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Faq } from "./Faq";
import { faqs } from "../content/site";

afterEach(() => {
  cleanup();
});

/** Answers contain newlines (bullet lists); match on whitespace-normalized text. */
const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const answerMatcher = (answer: string) => (content: string) => norm(content) === norm(answer);

describe("Faq accordion", () => {
  it("renders every category and question collapsed", () => {
    render(<Faq />);
    for (const group of faqs) {
      expect(screen.getByText(group.category)).toBeDefined();
      for (const item of group.questions) {
        expect(screen.getByText(item.q)).toBeDefined();
        expect(screen.queryByText(answerMatcher(item.a))).toBeNull();
      }
    }
  });

  it("expands a question on click and collapses it on a second click", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const first = faqs[0].questions[0];
    const button = screen.getByRole("button", { name: first.q });
    expect(button.getAttribute("aria-expanded")).toBe("false");

    await user.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(answerMatcher(first.a))).toBeDefined();

    await user.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText(answerMatcher(first.a))).toBeNull();
  });

  it("opens only one answer at a time", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const [first, second] = faqs[0].questions;
    await user.click(screen.getByRole("button", { name: first.q }));
    await user.click(screen.getByRole("button", { name: second.q }));
    expect(screen.queryByText(answerMatcher(first.a))).toBeNull();
    expect(screen.getByText(answerMatcher(second.a))).toBeDefined();
  });
});
