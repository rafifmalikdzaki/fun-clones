export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high";
export type TeamId = "marketing" | "branding" | "product" | "engineering";
export type WorkstreamId = "prototype" | "wireframe" | "branding" | "uiux";

export type Project = {
  id: string;
  name: string;
  subtitle: string;
  sprint: number;
  day: number;
  days: number;
  launch: string;
  privacy: string;
  synced: string;
};

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  assigneeId: string | null;
  workstream: WorkstreamId | null;
  due: string | null;
  priority: TaskPriority;
  createdAt: string;
};

export type Milestone = {
  id: string;
  title: string;
  dayLabel: string;
  dateNum: string;
  timeRange: string;
  place: string;
  tag: string;
};

export type Deliverable = {
  id: string;
  title: string;
  lead: string;
  due: string;
  status: string;
  progress: number;
  tone: "blue" | "orange" | "green";
};

export type Member = {
  id: string;
  name: string;
  role: string;
  team: TeamId;
  tasks: number;
  load: number;
  tone: string;
};

export type Workstream = {
  id: WorkstreamId;
  name: string;
  percent: number;
  delta: number;
  done: number;
  total: number;
  tone: "ink" | "blue";
};

export type Metrics = {
  sprintVelocity: number;
  storyPointsDone: number;
  storyPointsTotal: number;
  velocityDelta: number;
  deliverablesActive: number;
  deliverablesReview: number;
  deliverablesBlocked: number;
  onTimeRate: number;
  onTimeDelta: number;
  budgetUsed: number;
  budgetCap: number;
  budgetPct: number;
  activeTasks: number;
  dueSoon: number;
  dueSoonDelta: number;
  daysLeft: number;
  targetDone: number;
  productivity: number;
  productivityDelta: number;
  membersOnline: number;
  squads: number;
  membersTotal: number;
  teamVelocity: number;
  schedulePct: number;
  deliverablesAvg: number;
  squadLoad: number;
};

export type Settings = {
  signedIn: boolean;
  reducedMotion: boolean;
  notifications: boolean;
  displayName: string;
  email: string;
};

export type Snapshot = {
  project: Project;
  tasks: Task[];
  milestones: Milestone[];
  deliverables: Deliverable[];
  members: Member[];
  workstreams: Workstream[];
  metrics: Metrics;
  settings: Settings;
};

export type NewTaskInput = {
  title: string;
  assigneeId?: string | null;
  workstream?: WorkstreamId | null;
  due?: string | null;
  priority?: TaskPriority;
};

export type SearchHit = {
  id: string;
  kind: "task" | "milestone" | "person";
  title: string;
  subtitle: string;
  href: string;
};

export type DataRepository = {
  load(): Promise<Snapshot>;
  createTask(input: NewTaskInput): Promise<Snapshot>;
  completeTask(id: string): Promise<Snapshot>;
  setTaskStatus(id: string, status: TaskStatus): Promise<Snapshot>;
  saveSettings(patch: Partial<Settings>): Promise<Snapshot>;
};
