import { applyCompleteTask, applyCreateTask, applySettings, applyTaskStatus } from "./logic";
import { cloneSnapshot, createSeed } from "./seed";
import type { DataRepository, NewTaskInput, Snapshot, TaskStatus } from "./types";

export function createMemoryRepository(seed: Snapshot = createSeed()): DataRepository {
  let snapshot = cloneSnapshot(seed);

  return {
    async load() {
      return cloneSnapshot(snapshot);
    },
    async createTask(input: NewTaskInput) {
      snapshot = applyCreateTask(snapshot, input);
      return cloneSnapshot(snapshot);
    },
    async completeTask(id: string) {
      snapshot = applyCompleteTask(snapshot, id);
      return cloneSnapshot(snapshot);
    },
    async setTaskStatus(id: string, status: TaskStatus) {
      snapshot = applyTaskStatus(snapshot, id, status);
      return cloneSnapshot(snapshot);
    },
    async saveSettings(patch) {
      snapshot = applySettings(snapshot, patch);
      return cloneSnapshot(snapshot);
    },
  };
}
