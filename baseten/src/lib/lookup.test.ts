import { describe, expect, it } from "vitest";
import { customerStories } from "../content/customers";
import { lookupContent } from "./lookup";

describe("lookupContent", () => {
  it("finds a product page by slug", () => {
    const product = lookupContent("product", "grid");
    expect(product && "title" in product ? product.title : "").toContain("Match the right model");
  });

  it("finds every customer story in the sitemap set", () => {
    expect(customerStories).toHaveLength(31);
    expect(lookupContent("customer", "hebbia")).toBeTruthy();
  });

  it("returns a talk variant for the default form", () => {
    const talk = lookupContent("talk", "");
    expect(talk && "title" in talk ? talk.title : "").toContain("talk to a human");
  });
});
