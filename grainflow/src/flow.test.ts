import { describe, expect, it } from "vitest";
import {
  START_GRAINS,
  applyPointerImpulse,
  countForRadius,
  createFlow,
  grainsInBounds,
  numericalDivergence,
  occupiedCells,
  resizeFlow,
  sampleFlow,
  setGrainRadius,
  stepFlow,
} from "./flow";

const WIDTH = 800;
const HEIGHT = 480;

describe("grain flow", () => {
  it("keeps numerical divergence near zero away from the walls", () => {
    const samples: number[] = [];
    for (let y = 140; y <= 340; y += 40) {
      for (let x = 220; x <= 580; x += 40) {
        samples.push(Math.abs(numericalDivergence(x, y, 0.8, WIDTH, HEIGHT)));
      }
    }
    const mean =
      samples.reduce((sum, value) => sum + value, 0) / samples.length;
    const peak = Math.max(...samples);
    expect(mean).toBeLessThan(0.02);
    expect(peak).toBeLessThan(0.08);
    const center = sampleFlow(WIDTH / 2, HEIGHT / 2, 0.4, WIDTH, HEIGHT);
    expect(Number.isFinite(center.vx) && Number.isFinite(center.vy)).toBe(true);
  });

  it("keeps grains inside the canvas after many steps", () => {
    const state = createFlow(WIDTH, HEIGHT, START_GRAINS, 7);
    const pointer = { x: 0, y: 0, active: false };
    for (let i = 0; i < 240; i += 1) {
      stepFlow(state, pointer);
    }
    expect(grainsInBounds(state)).toBe(true);
  });

  it("keeps grains spread across the box", () => {
    const state = createFlow(WIDTH, HEIGHT, START_GRAINS, 11);
    const pointer = { x: 0, y: 0, active: false };
    for (let i = 0; i < 180; i += 1) {
      stepFlow(state, pointer);
    }
    const occupied = occupiedCells(state, 8, 6);
    expect(occupied).toBeGreaterThanOrEqual(36);
  });

  it("pushes nearby grains away from the pointer", () => {
    const state = createFlow(WIDTH, HEIGHT, START_GRAINS, 3);
    const index = 0;
    state.x[index] = 410;
    state.y[index] = 240;
    state.vx[index] = 0;
    state.vy[index] = 0;
    const pointer = { x: 400, y: 240, active: true };
    applyPointerImpulse(state, pointer);
    expect(state.vx[index]).toBeGreaterThan(0.5);
    const before = state.x[index];
    stepFlow(state, pointer);
    expect(state.x[index]).toBeGreaterThan(before);
  });

  it("raises grain count when the grain size shrinks", () => {
    const state = createFlow(WIDTH, HEIGHT, START_GRAINS, 5);
    const before = state.count;
    setGrainRadius(state, Math.max(4, state.radius * 0.7));
    expect(state.count).toBeGreaterThan(before);
    expect(state.count).toBe(countForRadius(state.radius, WIDTH, HEIGHT));
  });

  it("scales grain count with canvas area on resize", () => {
    const state = createFlow(WIDTH, HEIGHT, START_GRAINS, 5);
    const before = state.count;
    resizeFlow(state, WIDTH * 2, HEIGHT * 2);
    expect(state.count).toBeGreaterThan(before);
    expect(state.count).toBeLessThanOrEqual(2400);
  });
});
