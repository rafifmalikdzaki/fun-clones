import { chartIntro, chartRows, compareTable } from "../content/site";
import { BarChart } from "../components/BarChart";
import { Reveal } from "../components/Reveal";

export function Benchmarks() {
  return (
    <section className="section section-purple benchmarks">
      <div className="benchmarks-head">
        <Reveal>
          <h2 className="section-heading section-heading-invert">{chartIntro.heading}</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="section-body section-body-invert">{chartIntro.body}</p>
        </Reveal>
      </div>
      <Reveal className="charts-card" delay={140}>
        {chartRows.map((row, rowIndex) => (
          <div key={rowIndex} className="charts-row-block">
            {rowIndex > 0 && <hr className="charts-divider" />}
            <div
              className={`charts-row ${
                row.charts.length > 1
                  ? "charts-row-split"
                  : rowIndex === chartRows.length - 1
                    ? "charts-row-with-note"
                    : ""
              }`}
            >
              {row.charts.map((chart) => (
                <BarChart key={chart.id} chart={chart} />
              ))}
              {row.charts.length === 1 && rowIndex === chartRows.length - 1 && (
                <p className="charts-note charts-note-side">{row.note}</p>
              )}
            </div>
            {!(row.charts.length === 1 && rowIndex === chartRows.length - 1) && (
              <p className="charts-note">{row.note}</p>
            )}
          </div>
        ))}
        <div className="charts-sunset" aria-hidden="true" />
      </Reveal>
    </section>
  );
}

export function CompareTable() {
  return (
    <section className="section section-light compare">
      <Reveal className="compare-card">
        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                {compareTable.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareTable.rows.map((row, rowIndex) => (
                <tr
                  key={row[0]}
                  className={rowIndex === compareTable.highlightRow ? "compare-row-highlight" : ""}
                >
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <p className="compare-footnote">{compareTable.footnote}</p>
      </Reveal>
    </section>
  );
}
