// @vitest-environment jsdom
import { beforeEach, expect, it } from "vitest";
import {
  counts,
  createModel,
  forSpace,
  readCatalog,
  rollbackDeployment,
  saveSettings,
  setModelStatus,
} from "./catalog";

beforeEach(() => {
  localStorage.clear();
});

it("seeds the screenshot catalog counts", () => {
  const catalog = readCatalog();
  expect(counts(catalog)).toEqual({
    models: 12,
    knowledgeBases: 6,
    deployments: 8,
  });
  expect(catalog.settings.displayName).toBe("Jiro");
  expect(forSpace(catalog.models, "Production")).toHaveLength(5);
});

it("pauses a model and rolls back a failed deployment", () => {
  const start = readCatalog();
  setModelStatus(start.models[0].id, "paused");
  expect(readCatalog().models[0].status).toBe("paused");
  const failed = start.deployments.find((item) => item.status === "failed")!;
  rollbackDeployment(failed.id);
  const restored = readCatalog().deployments.find(
    (item) => item.id === failed.id,
  )!;
  expect(restored.status).toBe("live");
  expect(restored.version).toBe(failed.previousVersion);
  expect(restored.previousVersion).toBe(failed.version);
});

it("creates a model in the current space and updates the profile name", () => {
  createModel("claims-eval");
  expect(counts(readCatalog()).models).toBe(13);
  saveSettings("Jiro Lane", "Platform admin");
  expect(readCatalog().settings.displayName).toBe("Jiro Lane");
});
