// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from "vitest";
import { answer, readChats, send } from "./chats";

const context = {
  model: "claims-lite",
  source: "Legal docs",
  space: "Sandbox",
};

beforeEach(() => {
  localStorage.clear();
});

it("rejects whitespace without creating a chat", async () => {
  await expect(send({ draft: "  \n", context })).rejects.toThrow(
    "Enter a question",
  );
  expect(readChats()).toEqual([]);
});

it("uses the prompt and selected context to simulate a reply", () => {
  const reply = answer("LATENCY?", context);
  for (const value of Object.values(context)) expect(reply).toContain(value);
  expect(reply).toContain("p95");
  expect(answer("Compare models", context)).toContain("versus");
});

it("uses catalog incidents when explaining a deployment", () => {
  const reply = answer("Review the last failed deployment", {
    model: "grove-pro",
    source: "Legal docs",
    space: "Production",
  });
  expect(reply).toContain("grove-pro prod");
  expect(reply).toContain("v3");
});

it("persists turns and moves a reopened conversation to the front", async () => {
  vi.useFakeTimers();
  try {
    const first = send({ context, draft: " A " });
    await vi.runAllTimersAsync();
    const [{ id }] = await first;
    const second = send({ context, draft: "B" });
    await vi.runAllTimersAsync();
    await second;
    const followUp = send({ id, context, draft: "C" });
    await vi.runAllTimersAsync();
    expect(await followUp).toEqual(readChats());
    expect(
      readChats().map((chat) => chat.turns.map((turn) => turn.prompt)),
    ).toEqual([["A", "C"], ["B"]]);
  } finally {
    vi.useRealTimers();
  }
});
