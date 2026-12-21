import { DropdownMenu } from "@kobalte/core/dropdown-menu";
import {
  CalendarDays,
  ChevronDown,
  CircleGauge,
  Clock3,
  MessageSquare,
  Phone,
  Plus,
  UserPlus,
  Video,
  Wallet,
  Zap,
} from "@lucide/solid";
import { createMemo, createSignal, For } from "solid-js";
import { Avatar, AvatarGroup } from "../components/Avatar";
import { JoinMeetDialog } from "../components/JoinMeetDialog";
import { PopNumber } from "../components/PopNumber";
import { ProgressBar } from "../components/ProgressBar";
import { useStore } from "../data/store";
import { useUi } from "../data/ui";

export default function Overview() {
  const store = useStore();
  const ui = useUi();
  const [sprint, setSprint] = createSignal("Sprint 12");
  const [month, setMonth] = createSignal("Dec 2026");
  const [memberQuery, setMemberQuery] = createSignal("");
  const snap = () => store.snapshot();
  const metrics = () => snap().metrics;
  const members = () => snap().members;
  const squad = createMemo(() => {
    const needle = memberQuery().trim().toLowerCase();
    return members().filter((member) => {
      if (!["petrick", "tasya", "immanuel", "danyat"].includes(member.id)) return false;
      if (!needle) return true;
      return member.name.toLowerCase().includes(needle) || member.role.toLowerCase().includes(needle);
    });
  });

  return (
    <div class="overview">
      <section class="project-head">
        <div class="project-title">
          <div class="project-mark">G</div>
          <div class="t-stagger is-shown">
            <h1 class="t-stagger-line t-stagger-line--1">{snap().project.name}</h1>
            <p class="t-stagger-line t-stagger-line--2">{snap().project.subtitle}</p>
          </div>
        </div>
        <div class="project-actions">
          <button class="btn btn-ghost t-press t-focus-ring" type="button" onClick={() => ui.setInviteOpen(true)}>
            <UserPlus size={14} /> Invite
          </button>
          <button class="btn btn-dark t-press t-focus-ring" type="button" onClick={() => ui.setTaskOpen(true)}>
            <Plus size={14} /> New Task
          </button>
        </div>
      </section>

      <section class="meta-row">
        <span class="chip chip-warn">{snap().project.privacy}</span>
        <span class="chip chip-info">Launch: {snap().project.launch}</span>
        <div class="sprint-meter">
          <span>Sprint</span>
          <ProgressBar value={(snap().project.day / snap().project.days) * 100} color="#3b82f6" track="#e5e7eb" />
          <span>
            Day {snap().project.day}/{snap().project.days}
          </span>
        </div>
        <span class="chip chip-live">{snap().project.synced}</span>
        <AvatarGroup
          people={members()
            .slice(0, 4)
            .map((member) => ({ name: member.name, tone: member.tone }))}
          extra="8+ members"
        />
      </section>

      <section class="kpi-row">
        <article class="kpi kpi-blue">
          <header>
            <span>
              <Zap size={13} /> Sprint Velocity
            </span>
            <em>
              {metrics().storyPointsDone}/{metrics().storyPointsTotal} pts
            </em>
          </header>
          <strong>
            <PopNumber value={`${metrics().sprintVelocity}%`} />
          </strong>
          <p>Story points done</p>
          <ProgressBar value={metrics().sprintVelocity} color="#93c5fd" />
          <span class="kpi-delta">+{metrics().velocityDelta}%</span>
        </article>
        <article class="kpi kpi-purple">
          <header>
            <span>
              <CalendarDays size={13} /> Deliverables
            </span>
            <em>{metrics().deliverablesReview} in review</em>
          </header>
          <strong>
            <PopNumber value={metrics().deliverablesActive} />
          </strong>
          <p>Active sprint tasks</p>
          <ProgressBar value={72} color="#f0abfc" />
          <span class="kpi-delta warn">{metrics().deliverablesBlocked} blocked</span>
        </article>
        <article class="kpi kpi-green">
          <header>
            <span>
              <Clock3 size={13} /> On-Time Rate
            </span>
            <em>Dec 10–26</em>
          </header>
          <strong>
            <PopNumber value={`${metrics().onTimeRate}%`} />
          </strong>
          <p>Milestones on track</p>
          <ProgressBar value={metrics().onTimeRate} color="#86efac" />
          <span class="kpi-delta">+{metrics().onTimeDelta}%</span>
        </article>
        <article class="kpi kpi-ink">
          <header>
            <span>
              <Wallet size={13} /> Budget Burn
            </span>
            <em>{metrics().budgetPct}% used</em>
          </header>
          <strong>
            $<PopNumber value={metrics().budgetUsed} />k
          </strong>
          <p>Of ${metrics().budgetCap.toFixed(1)}k Q4 cap</p>
          <ProgressBar value={metrics().budgetPct} color="#c4b5fd" />
          <span class="kpi-delta">On pace</span>
        </article>
      </section>

      <section class="mid-grid">
        <article class="card progress-card">
          <header class="card-head">
            <div>
              <h2>
                <CircleGauge size={15} /> Project Progress
              </h2>
              <p>Completion velocity across 4 active workstreams</p>
            </div>
            <div class="card-tools">
              <span class="chip">In Progress</span>
              <DropdownMenu>
                <DropdownMenu.Trigger class="chip chip-btn t-focus-ring">
                  {sprint()} <ChevronDown size={12} />
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content class="t-dropdown menu is-open">
                    <DropdownMenu.Item class="menu-item" onSelect={() => setSprint("Sprint 12")}>
                      Sprint 12
                    </DropdownMenu.Item>
                    <DropdownMenu.Item class="menu-item" onSelect={() => setSprint("Sprint 11")}>
                      Sprint 11
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu>
            </div>
          </header>
          <div class="workstreams">
            <For each={snap().workstreams}>
              {(stream) => (
                <div class="stream">
                  <div class="stream-top">
                    <strong>{stream.percent}%</strong>
                    <span>+{stream.delta}%</span>
                  </div>
                  <div class={`pill-bar ${stream.tone}`}>
                    <i style={{ height: `${stream.percent}%` }} />
                  </div>
                  <b>{stream.name}</b>
                  <small>
                    {stream.done}/{stream.total} tasks
                  </small>
                </div>
              )}
            </For>
            <div class="target-box">
              <div class="target-pills">
                <span>{metrics().daysLeft} Days</span>
                <span>{metrics().targetDone}% done</span>
              </div>
              <strong>
                <PopNumber value={metrics().activeTasks} />
              </strong>
              <p>Active Tasks</p>
              <small>
                {metrics().dueSoon} due soon · +{metrics().dueSoonDelta}%
              </small>
              <div class="target-bar">
                <i style={{ width: `${metrics().targetDone}%` }} />
              </div>
              <footer>
                <span>Target</span>
                <span>Dec 26</span>
              </footer>
            </div>
          </div>
        </article>

        <article class="card schedule-card">
          <header class="card-head">
            <div>
              <h2>Time Schedule</h2>
              <p>Sprint 12 · Dec 10–16 · 3 upcoming</p>
            </div>
            <div class="card-tools">
              <DropdownMenu>
                <DropdownMenu.Trigger class="chip chip-btn t-focus-ring">
                  {month()} <ChevronDown size={12} />
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content class="t-dropdown menu is-open">
                    <DropdownMenu.Item class="menu-item" onSelect={() => setMonth("Dec 2026")}>
                      Dec 2026
                    </DropdownMenu.Item>
                    <DropdownMenu.Item class="menu-item" onSelect={() => setMonth("Nov 2026")}>
                      Nov 2026
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu>
              <span class="chip">{metrics().schedulePct}% Scheduled</span>
              <button class="icon-btn t-press t-focus-ring" type="button" aria-label="Add event">
                <Plus size={14} />
              </button>
            </div>
          </header>
          <div class="schedule-list">
            <For each={snap().milestones}>
              {(item) => (
                <div class="schedule-item">
                  <div class="date-badge">
                    <span>{item.dayLabel}</span>
                    <strong>{item.dateNum}</strong>
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>
                      {item.timeRange} · {item.place}
                    </p>
                  </div>
                  <span class={`chip tag-${item.tag === "Milestone" ? "warn" : item.tag === "Review" ? "purple" : "info"}`}>
                    {item.tag}
                  </span>
                </div>
              )}
            </For>
          </div>
        </article>
      </section>

      <section class="bottom-grid">
        <div class="stack">
          <article class="card mini">
            <header>
              <span>Project Productivity</span>
              <em class="up">+{metrics().productivityDelta}%</em>
            </header>
            <strong>
              <PopNumber value={metrics().productivity} /> <small>/Mo</small>
            </strong>
            <p>Tasks shipped</p>
            <svg class="spark" viewBox="0 0 80 28" aria-hidden="true">
              <polyline points="2,20 16,16 28,18 42,10 56,14 78,6" fill="none" stroke="#fb7185" stroke-width="2" />
            </svg>
          </article>
          <article class="card members-card">
            <header>
              <span>Time Members</span>
              <em>+35%</em>
            </header>
            <p>
              {metrics().membersOnline} online · {metrics().squads} squads
            </p>
            <strong>
              <PopNumber value={metrics().membersTotal} /> Members
            </strong>
          </article>
          <article class="card mini">
            <header>
              <span>Team Velocity</span>
              <em>Peak: Thu</em>
            </header>
            <strong>
              {metrics().teamVelocity} <small>/Mo</small>
            </strong>
            <p>Pts / week</p>
            <svg class="spark" viewBox="0 0 80 28" aria-hidden="true">
              <polyline points="2,18 18,12 30,16 46,8 60,14 78,10" fill="none" stroke="#f97316" stroke-width="2" />
            </svg>
          </article>
        </div>

        <article class="card review-card">
          <header class="card-head">
            <div>
              <h2>Garnaco Sprint Review</h2>
              <p>Sprint 12 · Executive & Design Alignment</p>
            </div>
            <span class="chip chip-info">Next Event</span>
          </header>
          <div class="meet-row">
            <div>
              <span>Meeting Time</span>
              <strong>3.00 - 4.30 PM</strong>
            </div>
            <div>
              <span>Friday, 11 Dec</span>
              <strong>Room 4B / Meet</strong>
            </div>
            <button class="btn btn-blue t-press t-focus-ring" type="button" onClick={() => ui.setMeetOpen(true)}>
              <Video size={14} /> Join Meet
            </button>
          </div>
          <div class="attend">
            <span>Attendants · 6 confirmed</span>
            <button class="chip chip-btn t-focus-ring" type="button" onClick={() => ui.setInviteOpen(true)}>
              Send invite
            </button>
            <AvatarGroup
              people={members()
                .slice(1, 5)
                .map((member) => ({ name: member.name, tone: member.tone }))}
              extra="2+"
            />
          </div>
          <div class="deliverables">
            <header>
              <h3>Active Deliverables</h3>
              <span>3 priority items</span>
              <em>{metrics().deliverablesAvg}% avg.</em>
            </header>
            <For each={snap().deliverables}>
              {(item) => (
                <div class="deliverable">
                  <i class={`dot ${item.tone}`} />
                  <div>
                    <strong>{item.title}</strong>
                    <p>
                      Lead: {item.lead} · {item.due}
                    </p>
                  </div>
                  <div class="mini-bar">
                    <i class={item.tone} style={{ width: `${item.progress}%` }} />
                  </div>
                  <span class="chip">{item.status}</span>
                  <b>{item.progress}%</b>
                </div>
              )}
            </For>
          </div>
        </article>

        <article class="card team-card">
          <header class="card-head">
            <div>
              <h2>Team Control</h2>
              <p>Sprint 12 squad · 12 tasks</p>
            </div>
            <span class="chip">4 Active</span>
          </header>
          <input
            class="team-search t-focus-ring"
            placeholder="Search team member..."
            value={memberQuery()}
            onInput={(event) => setMemberQuery(event.currentTarget.value)}
          />
          <For each={squad()} fallback={<p class="muted">No matching squad members.</p>}>
            {(member) => (
              <div class="team-row">
                <Avatar name={member.name} tone={member.tone} size={32} />
                <div>
                  <strong>{member.name}</strong>
                  <p>
                    {member.role} · {member.tasks === 1 ? "1 task" : `${member.tasks} tasks`}
                  </p>
                </div>
                <span class="team-actions">
                  <Phone size={14} />
                  <MessageSquare size={14} />
                </span>
              </div>
            )}
          </For>
          <div class="squad-load">
            <span>Squad Load</span>
            <ProgressBar value={metrics().squadLoad} color="#3b82f6" track="#e5e7eb" />
            <b>{metrics().squadLoad}%</b>
          </div>
        </article>
      </section>

      <JoinMeetDialog open={ui.meetOpen()} onOpenChange={ui.setMeetOpen} />
    </div>
  );
}
