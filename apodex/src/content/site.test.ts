import { describe, expect, it } from "vitest";
import {
  chartRows,
  compareTable,
  faqs,
  features,
  intro,
  nav,
  pricing,
  specs,
} from "./site";

describe("site content", () => {
  it("keeps six benchmark charts with six bars each", () => {
    const charts = chartRows.flatMap((row) => row.charts);
    expect(charts).toHaveLength(6);
    for (const chart of charts) {
      expect(chart.bars).toHaveLength(6);
      expect(chart.bars.some((bar) => bar.model === "apodex")).toBe(true);
    }
  });

  it("orders every chart from highest to lowest value", () => {
    for (const row of chartRows) {
      for (const chart of row.charts) {
        const values = chart.bars.map((bar) => bar.value);
        const sorted = [...values].sort((a, b) => b - a);
        expect(values).toEqual(sorted);
      }
    }
  });

  it("matches the comparison table to the chart data", () => {
    expect(compareTable.rows).toHaveLength(6);
    for (const row of compareTable.rows) {
      expect(row).toHaveLength(compareTable.columns.length);
    }
    const highlight = compareTable.rows[compareTable.highlightRow];
    expect(highlight[0]).toContain("Apodex Flash");
    // Apodex row: FrontierPhysics 4.00% and AA Index 31.00 agree with the charts.
    expect(highlight[2]).toBe("4.00%");
    expect(highlight[7]).toBe("31.00");
  });

  it("gives every FAQ question a non-empty answer", () => {
    expect(faqs.length).toBeGreaterThanOrEqual(4);
    for (const group of faqs) {
      expect(group.questions.length).toBeGreaterThanOrEqual(3);
      for (const item of group.questions) {
        expect(item.q.trim().length).toBeGreaterThan(0);
        expect(item.a.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps nav dropdowns, stats, specs, pricing and feature cards populated", () => {
    for (const item of nav) {
      expect(item.columns && item.columns.length).toBeGreaterThanOrEqual(1);
    }
    expect(intro.stats).toHaveLength(3);
    expect(intro.disciplines).toHaveLength(4);
    expect(specs.rows.length).toBeGreaterThanOrEqual(6);
    expect(pricing.rates).toHaveLength(3);
    expect(features.cards).toHaveLength(5);
  });
});
