import { isTauri } from "@tauri-apps/api/core";
import { createMemoryRepository } from "./memory";
import { createSqliteRepository } from "./sqlite";
import type { DataRepository } from "./types";

export async function createRepository(): Promise<DataRepository> {
  if (isTauri()) {
    return createSqliteRepository();
  }
  return createMemoryRepository();
}
