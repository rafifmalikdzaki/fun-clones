export const START_GRAINS = 650;
export const MIN_GRAINS = 120;
export const MAX_GRAINS = 2400;
export const MIN_RADIUS = 4;
export const MAX_RADIUS = 48;
export const FLOW_DAMPING = 0.92;
export const FIXED_DT = 1 / 60;
export const SPRITE_COUNT = 6;

const WAVE_COUNT = 4;
const WAVE_AMP = [78, 62, 48, 36];
const WAVE_KX = [0.017, -0.013, 0.009, -0.021];
const WAVE_KY = [0.011, 0.02, -0.016, -0.007];
const WAVE_OMEGA = [0.42, -0.33, 0.51, -0.24];
const WAVE_PHASE = [0.2, 1.15, 2.4, 0.75];

export type PointerSample = {
  x: number;
  y: number;
  active: boolean;
};

export type FlowState = {
  width: number;
  height: number;
  count: number;
  radius: number;
  time: number;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
};

export type FlowVelocity = {
  vx: number;
  vy: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function hashSeed(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function streamFunction(
  x: number,
  y: number,
  time: number,
): number {
  let psi = 0;
  for (let i = 0; i < WAVE_COUNT; i += 1) {
    psi +=
      WAVE_AMP[i] *
      Math.sin(WAVE_KX[i] * x + WAVE_KY[i] * y + WAVE_OMEGA[i] * time + WAVE_PHASE[i]);
  }
  return psi;
}

export function wallEnvelope(coord: number, size: number): number {
  const half = size * 0.5;
  const s = half === 0 ? 0 : (coord - half) / half;
  const s2 = s * s;
  const s4 = s2 * s2;
  const s8 = s4 * s4;
  return 1 - s8;
}

export function sampleFlow(
  x: number,
  y: number,
  time: number,
  width: number,
  height: number,
): FlowVelocity {
  let dPsiDx = 0;
  let dPsiDy = 0;
  for (let i = 0; i < WAVE_COUNT; i += 1) {
    const angle =
      WAVE_KX[i] * x + WAVE_KY[i] * y + WAVE_OMEGA[i] * time + WAVE_PHASE[i];
    const c = Math.cos(angle);
    dPsiDx += WAVE_AMP[i] * WAVE_KX[i] * c;
    dPsiDy += WAVE_AMP[i] * WAVE_KY[i] * c;
  }
  const curlX = dPsiDy * wallEnvelope(x, width);
  const curlY = -dPsiDx * wallEnvelope(y, height);
  return { vx: curlX, vy: curlY };
}

export function numericalDivergence(
  x: number,
  y: number,
  time: number,
  width: number,
  height: number,
  epsilon = 0.75,
): number {
  const right = sampleFlow(x + epsilon, y, time, width, height);
  const left = sampleFlow(x - epsilon, y, time, width, height);
  const up = sampleFlow(x, y + epsilon, time, width, height);
  const down = sampleFlow(x, y - epsilon, time, width, height);
  return (right.vx - left.vx + up.vy - down.vy) / (2 * epsilon);
}

export function radiusForCount(count: number, width: number, height: number): number {
  const area = Math.max(1, width * height);
  const spacing = Math.sqrt(area / Math.max(count, 1));
  return clamp(spacing * 0.46, MIN_RADIUS, MAX_RADIUS);
}

export function countForRadius(radius: number, width: number, height: number): number {
  const packed = Math.max(radius, MIN_RADIUS) / 0.46;
  const area = Math.max(1, width * height);
  return clamp(Math.round(area / (packed * packed)), MIN_GRAINS, MAX_GRAINS);
}

function spawnGrain(state: FlowState, index: number, seed: number): void {
  const rng = hashSeed(seed + index * 17);
  const pad = state.radius + 1;
  state.x[index] = pad + rng() * Math.max(1, state.width - pad * 2);
  state.y[index] = pad + rng() * Math.max(1, state.height - pad * 2);
  state.vx[index] = (rng() - 0.5) * 0.35;
  state.vy[index] = (rng() - 0.5) * 0.35;
}

export function createFlow(
  width: number,
  height: number,
  count = START_GRAINS,
  seed = 1,
): FlowState {
  const n = clamp(Math.floor(count), MIN_GRAINS, MAX_GRAINS);
  const rng = hashSeed(seed);
  const state: FlowState = {
    width,
    height,
    count: n,
    radius: radiusForCount(n, width, height),
    time: 0,
    x: new Float32Array(MAX_GRAINS),
    y: new Float32Array(MAX_GRAINS),
    vx: new Float32Array(MAX_GRAINS),
    vy: new Float32Array(MAX_GRAINS),
  };
  const pad = state.radius + 1;
  const cols = Math.max(1, Math.ceil(Math.sqrt((n * width) / Math.max(height, 1))));
  const rows = Math.max(1, Math.ceil(n / cols));
  for (let i = 0; i < n; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const jx = (rng() - 0.5) * 0.28;
    const jy = (rng() - 0.5) * 0.28;
    state.x[i] = clamp(((col + 0.5 + jx) / cols) * width, pad, width - pad);
    state.y[i] = clamp(((row + 0.5 + jy) / rows) * height, pad, height - pad);
    state.vx[i] = (rng() - 0.5) * 0.35;
    state.vy[i] = (rng() - 0.5) * 0.35;
  }
  for (let settle = 0; settle < 4; settle += 1) {
    collide(state);
    keepInBounds(state);
  }
  return state;
}

export function resizeFlow(state: FlowState, width: number, height: number): void {
  const prevArea = Math.max(1, state.width * state.height);
  const sx = state.width === 0 ? 1 : width / state.width;
  const sy = state.height === 0 ? 1 : height / state.height;
  for (let i = 0; i < state.count; i += 1) {
    state.x[i] *= sx;
    state.y[i] *= sy;
  }
  state.width = width;
  state.height = height;
  const nextArea = Math.max(1, width * height);
  setGrainCount(state, Math.round(state.count * (nextArea / prevArea)));
}

export function setGrainCount(state: FlowState, count: number): void {
  const next = clamp(Math.floor(count), MIN_GRAINS, MAX_GRAINS);
  if (next > state.count) {
    for (let i = state.count; i < next; i += 1) {
      spawnGrain(state, i, 91);
    }
  }
  state.count = next;
}

export function setGrainRadius(state: FlowState, radius: number): void {
  state.radius = clamp(radius, MIN_RADIUS, MAX_RADIUS);
  setGrainCount(state, countForRadius(state.radius, state.width, state.height));
  keepInBounds(state);
}

export function applyPointerImpulse(
  state: FlowState,
  pointer: PointerSample,
  radius = 78,
  strength = 7.5,
): void {
  if (!pointer.active) {
    return;
  }
  const r2 = radius * radius;
  for (let i = 0; i < state.count; i += 1) {
    const dx = state.x[i] - pointer.x;
    const dy = state.y[i] - pointer.y;
    const d2 = dx * dx + dy * dy;
    if (d2 <= 1e-6 || d2 >= r2) {
      continue;
    }
    const dist = Math.sqrt(d2);
    const falloff = 1 - dist / radius;
    const impulse = strength * falloff * falloff;
    state.vx[i] += (dx / dist) * impulse;
    state.vy[i] += (dy / dist) * impulse;
  }
}

function collide(state: FlowState): void {
  const n = state.count;
  const diameter = state.radius * 2;
  const cell = Math.max(diameter, 4);
  const cols = Math.max(1, Math.ceil(state.width / cell));
  const rows = Math.max(1, Math.ceil(state.height / cell));
  const cellCount = cols * rows;
  const counts = new Int32Array(cellCount);
  const grainCell = new Int32Array(n);

  for (let i = 0; i < n; i += 1) {
    const cx = clamp(Math.floor(state.x[i] / cell), 0, cols - 1);
    const cy = clamp(Math.floor(state.y[i] / cell), 0, rows - 1);
    const id = cy * cols + cx;
    grainCell[i] = id;
    counts[id] += 1;
  }

  const starts = new Int32Array(cellCount + 1);
  for (let i = 0; i < cellCount; i += 1) {
    starts[i + 1] = starts[i] + counts[i];
  }
  const cursor = starts.slice(0, cellCount);
  const order = new Int32Array(n);
  for (let i = 0; i < n; i += 1) {
    const id = grainCell[i];
    order[cursor[id]] = i;
    cursor[id] += 1;
  }

  const minDist = diameter;
  const minDist2 = minDist * minDist;

  for (let i = 0; i < n; i += 1) {
    const cx = clamp(Math.floor(state.x[i] / cell), 0, cols - 1);
    const cy = clamp(Math.floor(state.y[i] / cell), 0, rows - 1);
    for (let oy = -1; oy <= 1; oy += 1) {
      const ny = cy + oy;
      if (ny < 0 || ny >= rows) {
        continue;
      }
      for (let ox = -1; ox <= 1; ox += 1) {
        const nx = cx + ox;
        if (nx < 0 || nx >= cols) {
          continue;
        }
        const id = ny * cols + nx;
        const begin = starts[id];
        const end = starts[id + 1];
        for (let k = begin; k < end; k += 1) {
          const j = order[k];
          if (j <= i) {
            continue;
          }
          const dx = state.x[j] - state.x[i];
          const dy = state.y[j] - state.y[i];
          const d2 = dx * dx + dy * dy;
          if (d2 >= minDist2 || d2 <= 1e-8) {
            continue;
          }
          const dist = Math.sqrt(d2);
          const push = (minDist - dist) * 0.5;
          const nxn = dx / dist;
          const nyn = dy / dist;
          state.x[i] -= nxn * push;
          state.y[i] -= nyn * push;
          state.x[j] += nxn * push;
          state.y[j] += nyn * push;
          const rvx = state.vx[j] - state.vx[i];
          const rvy = state.vy[j] - state.vy[i];
          const closing = rvx * nxn + rvy * nyn;
          if (closing < 0) {
            const bounce = -(1 + 0.28) * closing * 0.5;
            state.vx[i] -= bounce * nxn;
            state.vy[i] -= bounce * nyn;
            state.vx[j] += bounce * nxn;
            state.vy[j] += bounce * nyn;
          }
        }
      }
    }
  }
}

function keepInBounds(state: FlowState): void {
  const pad = state.radius;
  const maxX = Math.max(pad, state.width - pad);
  const maxY = Math.max(pad, state.height - pad);
  for (let i = 0; i < state.count; i += 1) {
    if (state.x[i] < pad) {
      state.x[i] = pad;
      state.vx[i] *= -0.2;
    } else if (state.x[i] > maxX) {
      state.x[i] = maxX;
      state.vx[i] *= -0.2;
    }
    if (state.y[i] < pad) {
      state.y[i] = pad;
      state.vy[i] *= -0.2;
    } else if (state.y[i] > maxY) {
      state.y[i] = maxY;
      state.vy[i] *= -0.2;
    }
  }
}

export function stepFlow(
  state: FlowState,
  pointer: PointerSample,
  dt = FIXED_DT,
  jitter = 0.18,
): void {
  state.time += dt;
  const scale = dt / FIXED_DT;
  applyPointerImpulse(state, pointer);

  for (let i = 0; i < state.count; i += 1) {
    const flow = sampleFlow(state.x[i], state.y[i], state.time, state.width, state.height);
    const jx = Math.sin(state.time * 7.1 + i * 0.37) * jitter;
    const jy = Math.cos(state.time * 6.4 + i * 0.53) * jitter;
    state.vx[i] = (state.vx[i] + jx) * FLOW_DAMPING;
    state.vy[i] = (state.vy[i] + jy) * FLOW_DAMPING;
    state.x[i] += (flow.vx + state.vx[i]) * scale;
    state.y[i] += (flow.vy + state.vy[i]) * scale;
  }

  collide(state);
  collide(state);
  keepInBounds(state);
}

export function grainSpeed(state: FlowState, index: number): number {
  const flow = sampleFlow(
    state.x[index],
    state.y[index],
    state.time,
    state.width,
    state.height,
  );
  return Math.hypot(flow.vx + state.vx[index], flow.vy + state.vy[index]);
}

export function speedSpriteIndex(speed: number): number {
  const t = clamp(speed / 3.4, 0, 0.999);
  return Math.floor(t * SPRITE_COUNT);
}

export function occupiedCells(
  state: FlowState,
  cols: number,
  rows: number,
): number {
  const seen = new Uint8Array(cols * rows);
  let occupied = 0;
  for (let i = 0; i < state.count; i += 1) {
    const cx = clamp(Math.floor((state.x[i] / state.width) * cols), 0, cols - 1);
    const cy = clamp(Math.floor((state.y[i] / state.height) * rows), 0, rows - 1);
    const id = cy * cols + cx;
    if (seen[id] === 0) {
      seen[id] = 1;
      occupied += 1;
    }
  }
  return occupied;
}

export function grainsInBounds(state: FlowState): boolean {
  const pad = state.radius - 0.01;
  for (let i = 0; i < state.count; i += 1) {
    if (
      state.x[i] < pad ||
      state.y[i] < pad ||
      state.x[i] > state.width - pad ||
      state.y[i] > state.height - pad
    ) {
      return false;
    }
  }
  return true;
}
