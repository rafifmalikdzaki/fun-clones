export const FLUID_N_MAX = 192;
export const FLUID_N_MIN = 128;
export const DYE_TEX_SIZE = 512;
export const FIXED_DT = 1 / 60;

export type FluidPointer = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  active: boolean;
};

export type FluidState = {
  n: number;
  size: number;
  width: number;
  height: number;
  time: number;
  burstAge: number;
  u: Float32Array;
  v: Float32Array;
  u0: Float32Array;
  v0: Float32Array;
  dye: Float32Array;
  dye0: Float32Array;
  p: Float32Array;
  div: Float32Array;
  curl: Float32Array;
};

function idx(n: number, i: number, j: number): number {
  return i + (n + 2) * j;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function alloc(n: number): Float32Array {
  return new Float32Array((n + 2) * (n + 2));
}

function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function createFluid(
  width: number,
  height: number,
  n = FLUID_N_MAX,
): FluidState {
  const grid = clamp(Math.floor(n), FLUID_N_MIN, FLUID_N_MAX);
  const state: FluidState = {
    n: grid,
    size: (grid + 2) * (grid + 2),
    width,
    height,
    time: 0,
    burstAge: 0,
    u: alloc(grid),
    v: alloc(grid),
    u0: alloc(grid),
    v0: alloc(grid),
    dye: alloc(grid),
    dye0: alloc(grid),
    p: alloc(grid),
    div: alloc(grid),
    curl: alloc(grid),
  };
  seedIdleField(state);
  return state;
}

function seedIdleField(state: FluidState): void {
  const n = state.n;
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      const x = i / n;
      const y = j / n;
      const id = idx(n, i, j);
      const plume =
        0.05 +
        0.03 * Math.sin(x * 6.4 + y * 2.1) +
        0.025 * Math.cos(x * 2.7 - y * 5.2);
      state.dye[id] = Math.max(0.028, plume);
      state.u[id] = 0.018 * Math.sin(y * 4.8);
      state.v[id] = 0.014 * Math.cos(x * 3.9);
    }
  }
  splat(state, n * 0.28, n * 0.34, 0.42, 0.18, 0.09, n * 0.07);
  splat(state, n * 0.62, n * 0.48, -0.36, 0.28, 0.08, n * 0.065);
  splat(state, n * 0.46, n * 0.7, 0.22, -0.4, 0.075, n * 0.06);
}

export function resizeFluidWorld(
  state: FluidState,
  width: number,
  height: number,
): void {
  state.width = width;
  state.height = height;
}

function resampleField(
  src: Float32Array,
  srcN: number,
  dst: Float32Array,
  dstN: number,
): void {
  for (let j = 1; j <= dstN; j += 1) {
    const gy = 1 + ((j - 1) / Math.max(dstN - 1, 1)) * (srcN - 1);
    const j0 = Math.floor(gy);
    const j1 = Math.min(srcN, j0 + 1);
    const ty = gy - j0;
    for (let i = 1; i <= dstN; i += 1) {
      const gx = 1 + ((i - 1) / Math.max(dstN - 1, 1)) * (srcN - 1);
      const i0 = Math.floor(gx);
      const i1 = Math.min(srcN, i0 + 1);
      const tx = gx - i0;
      const a = src[idx(srcN, i0, j0)];
      const b = src[idx(srcN, i1, j0)];
      const c = src[idx(srcN, i0, j1)];
      const d = src[idx(srcN, i1, j1)];
      dst[idx(dstN, i, j)] =
        (1 - tx) * (1 - ty) * a + tx * (1 - ty) * b + (1 - tx) * ty * c + tx * ty * d;
    }
  }
}

export function shrinkFluid(state: FluidState): FluidState {
  const nextN = Math.max(FLUID_N_MIN, state.n - 16);
  if (nextN === state.n) {
    return state;
  }
  const next = createFluid(state.width, state.height, nextN);
  resampleField(state.u, state.n, next.u, nextN);
  resampleField(state.v, state.n, next.v, nextN);
  resampleField(state.dye, state.n, next.dye, nextN);
  next.time = state.time;
  next.burstAge = state.burstAge;
  return next;
}

function setBnd(n: number, b: number, x: Float32Array): void {
  for (let i = 1; i <= n; i += 1) {
    x[idx(n, 0, i)] = b === 1 ? -x[idx(n, 1, i)] : x[idx(n, 1, i)];
    x[idx(n, n + 1, i)] = b === 1 ? -x[idx(n, n, i)] : x[idx(n, n, i)];
    x[idx(n, i, 0)] = b === 2 ? -x[idx(n, i, 1)] : x[idx(n, i, 1)];
    x[idx(n, i, n + 1)] = b === 2 ? -x[idx(n, i, n)] : x[idx(n, i, n)];
  }
  x[idx(n, 0, 0)] = 0.5 * (x[idx(n, 1, 0)] + x[idx(n, 0, 1)]);
  x[idx(n, 0, n + 1)] = 0.5 * (x[idx(n, 1, n + 1)] + x[idx(n, 0, n)]);
  x[idx(n, n + 1, 0)] = 0.5 * (x[idx(n, n, 0)] + x[idx(n, n + 1, 1)]);
  x[idx(n, n + 1, n + 1)] = 0.5 * (x[idx(n, n, n + 1)] + x[idx(n, n + 1, n)]);
}

function linSolve(
  n: number,
  b: number,
  x: Float32Array,
  x0: Float32Array,
  a: number,
  c: number,
  iterations: number,
): void {
  const invC = 1 / c;
  for (let k = 0; k < iterations; k += 1) {
    for (let j = 1; j <= n; j += 1) {
      for (let i = 1; i <= n; i += 1) {
        x[idx(n, i, j)] =
          (x0[idx(n, i, j)] +
            a *
              (x[idx(n, i - 1, j)] +
                x[idx(n, i + 1, j)] +
                x[idx(n, i, j - 1)] +
                x[idx(n, i, j + 1)])) *
          invC;
      }
    }
    setBnd(n, b, x);
  }
}

function diffuse(
  n: number,
  b: number,
  x: Float32Array,
  x0: Float32Array,
  diff: number,
  dt: number,
): void {
  const a = dt * diff * n * n;
  linSolve(n, b, x, x0, a, 1 + 4 * a, 4);
}

function advect(
  n: number,
  b: number,
  d: Float32Array,
  d0: Float32Array,
  u: Float32Array,
  v: Float32Array,
  dt: number,
): void {
  const dt0 = dt * n;
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      let x = i - dt0 * u[idx(n, i, j)];
      let y = j - dt0 * v[idx(n, i, j)];
      x = clamp(x, 0.5, n + 0.5);
      y = clamp(y, 0.5, n + 0.5);
      const i0 = Math.floor(x);
      const i1 = i0 + 1;
      const j0 = Math.floor(y);
      const j1 = j0 + 1;
      const s1 = x - i0;
      const s0 = 1 - s1;
      const t1 = y - j0;
      const t0 = 1 - t1;
      d[idx(n, i, j)] =
        s0 * (t0 * d0[idx(n, i0, j0)] + t1 * d0[idx(n, i0, j1)]) +
        s1 * (t0 * d0[idx(n, i1, j0)] + t1 * d0[idx(n, i1, j1)]);
    }
  }
  setBnd(n, b, d);
}

function project(
  n: number,
  u: Float32Array,
  v: Float32Array,
  p: Float32Array,
  div: Float32Array,
): void {
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      div[idx(n, i, j)] =
        (-0.5 *
          (u[idx(n, i + 1, j)] -
            u[idx(n, i - 1, j)] +
            v[idx(n, i, j + 1)] -
            v[idx(n, i, j - 1)])) /
        n;
      p[idx(n, i, j)] = 0;
    }
  }
  setBnd(n, 0, div);
  setBnd(n, 0, p);
  linSolve(n, 0, p, div, 1, 4, 8);
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      u[idx(n, i, j)] -= 0.5 * n * (p[idx(n, i + 1, j)] - p[idx(n, i - 1, j)]);
      v[idx(n, i, j)] -= 0.5 * n * (p[idx(n, i, j + 1)] - p[idx(n, i, j - 1)]);
    }
  }
  setBnd(n, 1, u);
  setBnd(n, 2, v);
}

function fade(field: Float32Array, amount: number): void {
  for (let i = 0; i < field.length; i += 1) {
    field[i] *= amount;
  }
}

function splat(
  state: FluidState,
  gx: number,
  gy: number,
  forceX: number,
  forceY: number,
  dye: number,
  radius: number,
): void {
  const n = state.n;
  const r2 = radius * radius;
  const i0 = Math.max(1, Math.floor(gx - radius - 1));
  const i1 = Math.min(n, Math.ceil(gx + radius + 1));
  const j0 = Math.max(1, Math.floor(gy - radius - 1));
  const j1 = Math.min(n, Math.ceil(gy + radius + 1));
  for (let j = j0; j <= j1; j += 1) {
    for (let i = i0; i <= i1; i += 1) {
      const dx = i - gx;
      const dy = j - gy;
      const d2 = dx * dx + dy * dy;
      if (d2 > r2) {
        continue;
      }
      const w = 1 - d2 / r2;
      const id = idx(n, i, j);
      state.dye[id] += dye * w;
      state.u[id] += forceX * w;
      state.v[id] += forceY * w;
    }
  }
}

function canvasToGrid(
  state: FluidState,
  px: number,
  py: number,
): { gx: number; gy: number } {
  const n = state.n;
  return {
    gx: clamp((px / Math.max(state.width, 1)) * n, 1, n),
    gy: clamp((py / Math.max(state.height, 1)) * n, 1, n),
  };
}

export function addPointerStroke(state: FluidState, pointer: FluidPointer): void {
  if (!pointer.active) {
    return;
  }
  const n = state.n;
  const { gx, gy } = canvasToGrid(state, pointer.x, pointer.y);
  const scale = n / 80;
  splat(
    state,
    gx,
    gy,
    pointer.dx * 0.045 * scale,
    pointer.dy * 0.045 * scale,
    0.34,
    3.6 * scale,
  );
}

function emitWanderer(
  state: FluidState,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  omega: number,
  phase: number,
  dye: number,
): void {
  const n = state.n;
  const ang = state.time * omega + phase;
  const gx = (cx + Math.cos(ang) * rx) * n;
  const gy = (cy + Math.sin(ang * 0.81) * ry) * n;
  const forceX = -Math.sin(ang) * rx * omega * 1.35;
  const forceY = Math.cos(ang * 0.81) * ry * omega * 0.81 * 1.35;
  splat(state, gx, gy, forceX, forceY, dye, n * 0.055);
}

function emitAmbient(state: FluidState, dt: number): void {
  emitWanderer(state, 0.34, 0.4, 0.22, 0.17, 0.62, 0.2, 0.028);
  emitWanderer(state, 0.68, 0.58, 0.2, 0.16, -0.51, 1.8, 0.024);
  state.burstAge += dt;
  if (state.burstAge < 1.55) {
    return;
  }
  state.burstAge = 0;
  const serial = Math.floor(state.time * 10) + 3;
  const gx = (0.2 + hash01(serial) * 0.6) * state.n;
  const gy = (0.2 + hash01(serial + 17) * 0.6) * state.n;
  const ang = hash01(serial + 41) * Math.PI * 2;
  splat(
    state,
    gx,
    gy,
    Math.cos(ang) * 0.38,
    Math.sin(ang) * 0.38,
    0.07,
    state.n * 0.05,
  );
}

function confineVorticity(state: FluidState, dt: number): void {
  const n = state.n;
  const curl = state.curl;
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      curl[idx(n, i, j)] =
        0.5 *
        (state.v[idx(n, i + 1, j)] -
          state.v[idx(n, i - 1, j)] -
          (state.u[idx(n, i, j + 1)] - state.u[idx(n, i, j - 1)]));
    }
  }
  const strength = 7.5;
  for (let j = 2; j < n; j += 1) {
    for (let i = 2; i < n; i += 1) {
      const left = Math.abs(curl[idx(n, i - 1, j)]);
      const right = Math.abs(curl[idx(n, i + 1, j)]);
      const top = Math.abs(curl[idx(n, i, j - 1)]);
      const bottom = Math.abs(curl[idx(n, i, j + 1)]);
      let nx = 0.5 * (right - left);
      let ny = 0.5 * (bottom - top);
      const len = Math.hypot(nx, ny) + 1e-5;
      nx /= len;
      ny /= len;
      const spin = curl[idx(n, i, j)];
      const id = idx(n, i, j);
      state.u[id] += dt * strength * ny * spin;
      state.v[id] -= dt * strength * nx * spin;
    }
  }
}

export function stepFluid(
  state: FluidState,
  pointer: FluidPointer,
  dt = FIXED_DT,
): void {
  addPointerStroke(state, pointer);
  emitAmbient(state, dt);
  const n = state.n;
  state.u0.set(state.u);
  diffuse(n, 1, state.u, state.u0, 0.00005, dt);
  state.v0.set(state.v);
  diffuse(n, 2, state.v, state.v0, 0.00005, dt);
  project(n, state.u, state.v, state.p, state.div);
  confineVorticity(state, dt);
  state.u0.set(state.u);
  state.v0.set(state.v);
  advect(n, 1, state.u, state.u0, state.u0, state.v0, dt);
  advect(n, 2, state.v, state.v0, state.u0, state.v0, dt);
  project(n, state.u, state.v, state.p, state.div);

  state.dye0.set(state.dye);
  diffuse(n, 0, state.dye, state.dye0, 0.00003, dt);
  state.dye0.set(state.dye);
  advect(n, 0, state.dye, state.dye0, state.u, state.v, dt);
  fade(state.dye, 0.994);
  fade(state.u, 0.997);
  fade(state.v, 0.997);
  keepFieldAlive(state);
  state.time += dt;
}

function keepFieldAlive(state: FluidState): void {
  const n = state.n;
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      const id = idx(n, i, j);
      if (state.dye[id] < 0.03) {
        state.dye[id] += (0.03 - state.dye[id]) * 0.04;
      }
      if (state.dye[id] > 0.9) {
        state.dye[id] = 0.9;
      }
    }
  }
}

export type FluidSample = {
  u: number;
  v: number;
  dye: number;
  speed: number;
};

function sampleField(
  n: number,
  field: Float32Array,
  gx: number,
  gy: number,
): number {
  const i0 = clamp(Math.floor(gx), 1, n);
  const j0 = clamp(Math.floor(gy), 1, n);
  const i1 = Math.min(n, i0 + 1);
  const j1 = Math.min(n, j0 + 1);
  const tx = gx - i0;
  const ty = gy - j0;
  const a = field[idx(n, i0, j0)];
  const b = field[idx(n, i1, j0)];
  const c = field[idx(n, i0, j1)];
  const d = field[idx(n, i1, j1)];
  return (1 - tx) * (1 - ty) * a + tx * (1 - ty) * b + (1 - tx) * ty * c + tx * ty * d;
}

export function sampleFluid(state: FluidState, px: number, py: number): FluidSample {
  const n = state.n;
  const gx = clamp((px / Math.max(state.width, 1)) * n + 0.5, 1, n);
  const gy = clamp((py / Math.max(state.height, 1)) * n + 0.5, 1, n);
  const u = sampleField(n, state.u, gx, gy);
  const v = sampleField(n, state.v, gx, gy);
  const dye = sampleField(n, state.dye, gx, gy);
  return { u, v, dye, speed: Math.hypot(u, v) };
}

export function fieldsAreFinite(state: FluidState): boolean {
  for (let i = 0; i < state.size; i += 1) {
    if (
      !Number.isFinite(state.u[i]) ||
      !Number.isFinite(state.v[i]) ||
      !Number.isFinite(state.dye[i])
    ) {
      return false;
    }
  }
  return true;
}

export function dyeSum(state: FluidState): number {
  let sum = 0;
  for (let i = 0; i < state.size; i += 1) {
    sum += state.dye[i];
  }
  return sum;
}

export function meanSpeed(state: FluidState): number {
  const n = state.n;
  let sum = 0;
  let count = 0;
  for (let j = 1; j <= n; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      const id = idx(n, i, j);
      sum += Math.hypot(state.u[id], state.v[id]);
      count += 1;
    }
  }
  return sum / Math.max(count, 1);
}

export function bandDye(state: FluidState, j0: number, j1: number): number {
  const n = state.n;
  const from = clamp(Math.floor(j0), 1, n);
  const to = clamp(Math.floor(j1), 1, n);
  let sum = 0;
  for (let j = from; j <= to; j += 1) {
    for (let i = 1; i <= n; i += 1) {
      sum += state.dye[idx(n, i, j)];
    }
  }
  return sum;
}

export function writeDyeImage(
  state: FluidState,
  image: ImageData,
): void {
  const n = state.n;
  const data = image.data;
  const w = image.width;
  const h = image.height;
  for (let y = 0; y < h; y += 1) {
    const gy = 1 + (y / Math.max(h - 1, 1)) * (n - 1);
    const j0 = Math.floor(gy);
    const j1 = Math.min(n, j0 + 1);
    const ty = gy - j0;
    for (let x = 0; x < w; x += 1) {
      const gx = 1 + (x / Math.max(w - 1, 1)) * (n - 1);
      const i0 = Math.floor(gx);
      const i1 = Math.min(n, i0 + 1);
      const tx = gx - i0;
      const d00 = state.dye[idx(n, i0, j0)];
      const d10 = state.dye[idx(n, i1, j0)];
      const d01 = state.dye[idx(n, i0, j1)];
      const d11 = state.dye[idx(n, i1, j1)];
      const dye =
        (1 - tx) * (1 - ty) * d00 +
        tx * (1 - ty) * d10 +
        (1 - tx) * ty * d01 +
        tx * ty * d11;
      const raw = clamp((dye - 0.04) / 0.5, 0, 1);
      const t = raw * raw * (3 - 2 * raw);
      const p = (y * w + x) * 4;
      data[p] = 11 + t * 64;
      data[p + 1] = 15 + t * 78;
      data[p + 2] = 22 + t * 150;
      data[p + 3] = 255;
    }
  }
}
