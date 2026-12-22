import { describe, expect, it } from "vitest";
import { libraryModels } from "../content/library";
import { filterLibrary } from "./library";

describe("filterLibrary", () => {
  it("returns every model when query and category are empty", () => {
    expect(filterLibrary(libraryModels, "", "all")).toHaveLength(libraryModels.length);
  });

  it("filters by category", () => {
    const speech = filterLibrary(libraryModels, "", "text-to-speech");
    expect(speech.length).toBeGreaterThan(0);
    expect(speech.every((model) => model.category === "text-to-speech")).toBe(true);
  });

  it("searches name and publisher", () => {
    const hits = filterLibrary(libraryModels, "deepseek", "all");
    expect(hits.some((model) => model.name.includes("DeepSeek"))).toBe(true);
    expect(hits.every((model) => `${model.name} ${model.publisher}`.toLowerCase().includes("deepseek"))).toBe(true);
  });
});
