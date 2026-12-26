// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it } from "vitest";
import { router } from "./router";

window.scrollTo = () => {};
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "#/ask";
});

afterEach(() => {
  cleanup();
});

function renderApp() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

it("greets Jiro, edits a starter, sends with context and reopens the saved route", async () => {
  const user = userEvent.setup();
  renderApp();
  expect(
    await screen.findByRole("heading", { name: /Ask about your models, Jiro/ }),
  ).toBeDefined();
  const input = await screen.findByRole("textbox", { name: "Question" });
  const send = screen.getByRole("button", { name: "Send" });
  expect(send.hasAttribute("disabled")).toBe(true);
  await user.click(screen.getByText("Weekly model report"));
  expect(screen.getByDisplayValue(/Write a weekly/)).toBe(input);
  await user.click(screen.getByText("Compare models"));
  await user.type(input, " today");
  await user.selectOptions(screen.getByLabelText("Environment"), "Staging");
  await user.click(send);
  expect(screen.getByText(/Preparing simulated/)).toBeDefined();
  await screen.findByText(/Staging · claims-assist/, {}, { timeout: 4000 });
  const address = window.location.hash;
  expect(address).toMatch(/^#\/ask\//);
  await user.click(screen.getByRole("link", { name: "Ask Grove — new chat" }));
  await screen.findByRole("heading", { name: /Ask about your models, Jiro/ });
  await user.click(screen.getByText("History", { selector: "button" }));
  const history = screen.getByRole("dialog", { name: "History" });
  await user.click(within(history).getByText("Compare models today"));
  await screen.findByText(/Staging · claims-assist/);
  expect(window.location.hash).toBe(address);
}, 15000);

it("opens models from the sidebar and pauses a model", async () => {
  const user = userEvent.setup();
  window.location.hash = "#/";
  renderApp();
  await screen.findByRole("heading", { name: /Production overview/ });
  await user.click(screen.getByRole("link", { name: /Models/ }));
  await screen.findByRole("heading", { name: "Models" });
  await user.click(screen.getByRole("link", { name: "claims-assist" }));
  await user.click(screen.getByRole("button", { name: "Pause" }));
  await screen.findByRole("button", { name: "Resume" });
  expect(screen.getByText("paused")).toBeDefined();
}, 15000);
