import { describe, expect, it } from "vitest";
import {
  addPointerStroke,
  bandDye,
  createFluid,
  dyeSum,
  fieldsAreFinite,
  meanSpeed,
  shrinkFluid,
  stepFluid,
} from "./fluid";

describe("fluid", () => {
  it("keeps dye and velocity finite after stepping", () => {
    const fluid = createFluid(800, 480, 48);
    const pointer = { x: 200, y: 180, dx: 12, dy: -4, active: true };
    for (let i = 0; i < 40; i += 1) {
      pointer.x += 4;
      pointer.y += 1;
      stepFluid(fluid, pointer);
    }
    expect(fieldsAreFinite(fluid)).toBe(true);
  });

  it("adds dye when the pointer strokes the grid", () => {
    const fluid = createFluid(800, 480, 48);
    const before = dyeSum(fluid);
    addPointerStroke(fluid, { x: 400, y: 240, dx: 8, dy: 0, active: true });
    expect(dyeSum(fluid)).toBeGreaterThan(before + 0.2);
  });

  it("keeps an independent current moving without the pointer", () => {
    const fluid = createFluid(800, 480, 48);
    const idle = { x: 0, y: 0, dx: 0, dy: 0, active: false };
    for (let i = 0; i < 90; i += 1) {
      stepFluid(fluid, idle);
    }
    expect(fieldsAreFinite(fluid)).toBe(true);
    expect(meanSpeed(fluid)).toBeGreaterThan(0.02);
  });

  it("places a top-of-canvas stroke in the top of the dye grid", () => {
    const fluid = createFluid(800, 480, 48);
    addPointerStroke(fluid, { x: 400, y: 18, dx: 12, dy: 0, active: true });
    const top = bandDye(fluid, 1, fluid.n / 3);
    const bottom = bandDye(fluid, (fluid.n * 2) / 3, fluid.n);
    expect(top).toBeGreaterThan(bottom);
  });

  it("keeps the dye field when the grid shrinks", () => {
    const fluid = createFluid(800, 480, 192);
    addPointerStroke(fluid, { x: 400, y: 40, dx: 10, dy: 0, active: true });
    const before = dyeSum(fluid);
    const next = shrinkFluid(fluid);
    expect(next.n).toBeLessThan(fluid.n);
    expect(dyeSum(next)).toBeGreaterThan(before * 0.35);
    expect(bandDye(next, 1, next.n / 3)).toBeGreaterThan(
      bandDye(next, (next.n * 2) / 3, next.n),
    );
  });
});
