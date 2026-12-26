// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { router } from "./router";

// jsdom lacks native dialog and scrolling behavior.
window.scrollTo = () => {};
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};

it("edits a starter, sends with context and reopens the saved route", async () => {
  const user = userEvent.setup();
  render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  const input = await screen.findByRole("textbox");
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
  expect(address).toMatch(/^#\/chat\//);
  await user.click(screen.getByRole("button", { name: /new chat/ }));
  await screen.findByRole("heading", { name: /Ask about/ });
  await user.click(screen.getByText("History", { selector: "button" }));
  const history = screen.getByRole("dialog");
  await user.click(within(history).getByText("Compare models today"));
  await screen.findByText(/Staging · claims-assist/);
  expect(window.location.hash).toBe(address);
}, 15000);
