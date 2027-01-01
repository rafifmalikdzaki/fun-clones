# 5. Content as typed data

**Goal:** all copy and numbers live in one typed module; components render
data and never hardcode content. This is the clone's "backend engineering"
layer — contracts first, rendering second.

## The contract

`src/content/site.ts` exports interfaces **and** the data:

```ts
export interface Bar {
  model: ModelKey;   // "apodex" | "deepseek" | "amazon" | "mistral"
  name: string;
  value: number;     // numeric, for scaling
  display: string;   // formatted, for the label
}

export interface Chart {
  id: string;
  title: string;
  bars: Bar[];
}
```

Separating `value` (number) from `display` (string) is deliberate: the chart
scales by the number and labels with the string, so "4.00%" and "31.00" (the
AA Index has no percent sign) both work without parsing.

## Why this matters

- **One place to edit.** Changing a benchmark score means editing data, not
  hunting through JSX.
- **Types are documentation.** `ChartRow { charts: Chart[]; note: string }`
  tells you a row is one or two charts plus an explanatory note.
- **Tests can verify invariants** without rendering anything (next lesson).

## Rendering from data

Sections map over data instead of repeating JSX:

```tsx
{chartRows.map((row, rowIndex) => (
  <div key={rowIndex} className="charts-row-block">
    <div className={row.charts.length > 1 ? "charts-row charts-row-split" : "charts-row"}>
      {row.charts.map((chart) => <BarChart key={chart.id} chart={chart} />)}
    </div>
    <p className="charts-note">{row.note}</p>
  </div>
))}
```

The layout itself is data-driven: one chart renders full-width, two charts
render as a split row, and the last row pairs its chart with a side note. The
component count stays fixed while the content grows.

## Invariant tests (data level)

`src/content/site.test.ts` locks the rules the page promises:

```ts
it("orders every chart from highest to lowest value", () => {
  for (const row of chartRows) {
    for (const chart of row.charts) {
      const values = chart.bars.map((bar) => bar.value);
      expect(values).toEqual([...values].sort((a, b) => b - a));
    }
  }
});

it("matches the comparison table to the chart data", () => {
  const highlight = compareTable.rows[compareTable.highlightRow];
  expect(highlight[0]).toContain("Apodex Flash");
  expect(highlight[2]).toBe("4.00%");   // agrees with the FrontierPhysics chart
});
```

These run in milliseconds with no DOM. If you edit a score in the chart but
forget the table, the test fails — the same way a backend schema test catches
drift between two representations of one fact.

## Exercise

1. Add a seventh chart (invent plausible numbers) and a matching table column.
   Run `pnpm test` — which invariants catch an unsorted bar list?
2. Deliberately break the table/chart agreement and read the failure message.
   Then fix it. Feeling what the test protects is the lesson.
