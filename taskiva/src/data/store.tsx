import {
  createContext,
  createMemo,
  createSignal,
  useContext,
  type ParentProps,
} from "solid-js";
import { openTaskCount } from "./logic";
import { createRepository } from "./repository";
import { createSeed } from "./seed";
import type { NewTaskInput, Settings, Snapshot, TaskStatus } from "./types";

export type ToastState = { id: number; message: string } | null;

type Store = {
  ready: () => boolean;
  snapshot: () => Snapshot;
  toast: () => ToastState;
  openCount: () => number;
  reducedMotion: () => boolean;
  showToast: (message: string) => void;
  hideToast: () => void;
  createTask: (input: NewTaskInput) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  setTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  saveSettings: (patch: Partial<Settings>) => Promise<void>;
};

const StoreContext = createContext<Store>();

export function StoreProvider(props: ParentProps) {
  const [ready, setReady] = createSignal(false);
  const [snapshot, setSnapshot] = createSignal<Snapshot>(createSeed());
  const [toast, setToast] = createSignal<ToastState>(null);
  let toastTimer = 0;
  let repoPromise = createRepository();

  void repoPromise.then(async (repo) => {
    setSnapshot(await repo.load());
    setReady(true);
  });

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer);
    setToast({ id: Date.now(), message });
    toastTimer = window.setTimeout(() => setToast(null), 2400);
  };

  const value: Store = {
    ready,
    snapshot,
    toast,
    openCount: createMemo(() => openTaskCount(snapshot())),
    reducedMotion: createMemo(() => snapshot().settings.reducedMotion),
    showToast,
    hideToast: () => setToast(null),
    async createTask(input) {
      const repo = await repoPromise;
      setSnapshot(await repo.createTask(input));
      showToast("Task created");
    },
    async completeTask(id) {
      const repo = await repoPromise;
      setSnapshot(await repo.completeTask(id));
      showToast("Task completed");
    },
    async setTaskStatus(id, status) {
      const repo = await repoPromise;
      setSnapshot(await repo.setTaskStatus(id, status));
    },
    async saveSettings(patch) {
      const repo = await repoPromise;
      setSnapshot(await repo.saveSettings(patch));
    },
  };

  return <StoreContext value={value}>{props.children}</StoreContext>;
}

export function useStore(): Store {
  return useContext(StoreContext);
}
