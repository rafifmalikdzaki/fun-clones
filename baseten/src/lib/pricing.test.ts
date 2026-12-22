import { describe, expect, it } from "vitest";
import { gpuPricing, tokenPricing } from "../content/pricing";
import { hourlyFromMinute, isMissingPrice } from "./pricing";

describe("pricing helpers", () => {
  it("treats em dashes as missing token prices", () => {
    expect(isMissingPrice("—")).toBe(true);
    expect(isMissingPrice(tokenPricing[0]?.cache ?? "")).toBe(true);
  });

  it("converts a per-minute GPU rate to an hourly estimate", () => {
    expect(hourlyFromMinute("$0.10833")).toBe(6.5);
    expect(hourlyFromMinute(gpuPricing[3]?.minute ?? "")).toBe(6.5);
  });
});
