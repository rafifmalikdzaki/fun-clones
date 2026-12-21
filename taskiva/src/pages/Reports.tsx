import { Tabs } from "@kobalte/core/tabs";
import { createSignal, For } from "solid-js";
import { PopNumber } from "../components/PopNumber";
import { ProgressBar } from "../components/ProgressBar";
import { SlidingTabs } from "../components/SlidingTabs";
import { useStore } from "../data/store";

export default function Reports() {
  const store = useStore();
  const [tab, setTab] = createSignal("sprint");
  const metrics = () => store.snapshot().metrics;

  return (
    <div class="page">
      <header class="page-head">
        <h1>Report Overview</h1>
        <p>Sprint and budget charts from the stored Garnaco metrics.</p>
      </header>
      <SlidingTabs
        value={tab()}
        onChange={setTab}
        items={[
          { value: "sprint", label: "Sprint" },
          { value: "budget", label: "Budget" },
        ]}
      />
      <Tabs value={tab()} onChange={setTab}>
        <Tabs.Content value="sprint">
          <div class="kpi-row">
            <article class="kpi kpi-blue">
              <header>
                <span>Sprint Velocity</span>
              </header>
              <strong>
                <PopNumber value={`${metrics().sprintVelocity}%`} />
              </strong>
              <ProgressBar value={metrics().sprintVelocity} />
            </article>
            <article class="kpi kpi-green">
              <header>
                <span>On-Time Rate</span>
              </header>
              <strong>
                <PopNumber value={`${metrics().onTimeRate}%`} />
              </strong>
              <ProgressBar value={metrics().onTimeRate} />
            </article>
            <article class="kpi kpi-purple">
              <header>
                <span>Active tasks</span>
              </header>
              <strong>
                <PopNumber value={metrics().activeTasks} />
              </strong>
              <ProgressBar value={metrics().targetDone} />
            </article>
            <article class="kpi kpi-ink">
              <header>
                <span>Team Velocity</span>
              </header>
              <strong>{metrics().teamVelocity}/Mo</strong>
              <ProgressBar value={68} />
            </article>
          </div>
          <article class="card">
            <h2>Workstream completion</h2>
            <For each={store.snapshot().workstreams}>
              {(stream) => (
                <div class="report-row">
                  <span>{stream.name}</span>
                  <ProgressBar value={stream.percent} color="#2563eb" track="#e5e7eb" />
                  <b>{stream.percent}%</b>
                </div>
              )}
            </For>
          </article>
        </Tabs.Content>
        <Tabs.Content value="budget">
          <article class="card">
            <h2>Q4 budget burn</h2>
            <p>
              ${metrics().budgetUsed}k of ${metrics().budgetCap.toFixed(1)}k · {metrics().budgetPct}% used
            </p>
            <ProgressBar value={metrics().budgetPct} color="#7c3aed" track="#e5e7eb" />
            <p class="muted">On pace for the Dec 26 launch cap.</p>
          </article>
        </Tabs.Content>
      </Tabs>
    </div>
  );
}
