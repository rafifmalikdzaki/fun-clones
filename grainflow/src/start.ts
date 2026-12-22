import {
  AmbientLight,
  Color,
  DirectionalLight,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  Object3D,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  BufferAttribute,
  BufferGeometry,
  AdditiveBlending,
  DoubleSide,
  WebGLRenderer,
  ACESFilmicToneMapping,
  SRGBColorSpace,
  DataTexture,
  LinearFilter,
  PlaneGeometry,
  RGBAFormat,
} from "three";
import {
  FIXED_DT,
  MAX_GRAINS,
  MAX_RADIUS,
  MIN_GRAINS,
  MIN_RADIUS,
  START_GRAINS,
  createFlow,
  grainSpeed,
  resizeFlow,
  setGrainCount,
  setGrainRadius,
  stepFlow,
  wallEnvelope,
  type FlowState,
  type PointerSample,
} from "./flow";
import {
  DYE_TEX_SIZE,
  FLUID_N_MAX,
  createFluid,
  resizeFluidWorld,
  sampleFluid,
  shrinkFluid,
  stepFluid,
  writeDyeImage,
  type FluidPointer,
  type FluidState,
} from "./fluid";

export type SplashMode = "grain" | "strings" | "fluid";

const DPR_CAP = 1.5;
const FRAME_BUDGET_MS = 16;
const MAX_LINES = 56;
const TRAIL = 80;
const VERTS_PER_SAMPLE = 4;
const RIBBON_VERTS = MAX_LINES * TRAIL * VERTS_PER_SAMPLE;
const RIBBON_INDICES = MAX_LINES * (TRAIL - 1) * 18;
const CHARCOAL = 0x0c0d10;

type SplashStats = {
  mode: SplashMode;
  frameMs: number;
  grainCount: number;
  grainRadius: number;
  fluidN: number;
  drawSkip: number;
  qualityDropped: boolean;
};

const pointer: PointerSample = { x: 0, y: 0, active: false };
const fluidPointer: FluidPointer = {
  x: 0,
  y: 0,
  dx: 0,
  dy: 0,
  active: false,
};

const dummy = new Object3D();
const grainColor = new Color();
const glowColor = new Color();
const headX = new Float32Array(MAX_LINES);
const headY = new Float32Array(MAX_LINES);
const lineAge = new Float32Array(MAX_LINES);
const lineLife = new Float32Array(MAX_LINES);
const lineWarm = new Uint8Array(MAX_LINES);
const trailX = new Float32Array(MAX_LINES * TRAIL);
const trailY = new Float32Array(MAX_LINES * TRAIL);
const trailSpeed = new Float32Array(MAX_LINES * TRAIL);
const ribbonPositions = new Float32Array(RIBBON_VERTS * 3);
const ribbonColors = new Float32Array(RIBBON_VERTS * 3);
const ribbonIndices = new Uint16Array(RIBBON_INDICES);

let mode: SplashMode = "grain";
let canvas: HTMLCanvasElement | null = null;
let renderer: WebGLRenderer | null = null;
let camera: OrthographicCamera | null = null;
let grainScene: Scene | null = null;
let fluidScene: Scene | null = null;
let grainMesh: InstancedMesh | null = null;
let streamlines: Mesh | null = null;
let dyeMesh: Mesh | null = null;
let dyeTexture: DataTexture | null = null;
let dyePixels: Uint8ClampedArray | null = null;
let dyeImage: ImageData | null = null;
let flow: FlowState | null = null;
let fluid: FluidState | null = null;
let cssWidth = 880;
let cssHeight = 640;
let lastTs = 0;
let acc = 0;
let frameIndex = 0;
let drawSkip = 1;
let grainFrameMs = 0;
let fluidFrameMs = 0;
let qualityDropped = false;
let running = false;
let lastPointerX = Number.NaN;
let lastPointerY = Number.NaN;
let overBudgetFrames = 0;
let stringTime = 0;
let lineCount = 56;
let spawnSerial = 1;

function stats(): SplashStats {
  return {
    mode,
    frameMs: mode === "grain" ? grainFrameMs : fluidFrameMs,
    grainCount: flow?.count ?? START_GRAINS,
    grainRadius: flow?.radius ?? 12,
    fluidN: fluid?.n ?? FLUID_N_MAX,
    drawSkip,
    qualityDropped,
  };
}

function publishStats(): void {
  const host = window as Window & { __grainflow?: SplashStats };
  host.__grainflow = stats();
}

function notifyControls(): void {
  window.dispatchEvent(new CustomEvent("grainflow-change", { detail: stats() }));
}

export function getGrainCount(): number {
  return flow?.count ?? START_GRAINS;
}

export function getGrainRadius(): number {
  return flow?.radius ?? 12;
}

export function setGrainAmount(count: number): void {
  if (!flow) {
    return;
  }
  setGrainCount(flow, count);
  notifyControls();
}

export function setGrainSize(radius: number): void {
  if (!flow) {
    return;
  }
  setGrainRadius(flow, radius);
  notifyControls();
}

export { MAX_GRAINS, MAX_RADIUS, MIN_GRAINS, MIN_RADIUS, START_GRAINS };

export function getMode(): SplashMode {
  return mode;
}

export function setMode(next: SplashMode): void {
  mode = next;
  drawSkip = 1;
  frameIndex = 0;
  qualityDropped = false;
  overBudgetFrames = 0;
  if (next === "strings") {
    seedAllLines();
  }
  const toggle = document.getElementById("mode-toggle");
  if (toggle) {
    for (const button of toggle.querySelectorAll("button")) {
      const pressed = button.dataset.mode === next;
      button.setAttribute("aria-pressed", pressed ? "true" : "false");
    }
  }
  publishStats();
  notifyControls();
}

function capDpr(): number {
  return Math.min(window.devicePixelRatio || 1, DPR_CAP);
}

function worldX(x: number): number {
  return x - cssWidth * 0.5;
}

function worldY(y: number): number {
  return cssHeight * 0.5 - y;
}

function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function activeLineCount(): number {
  const area = cssWidth * cssHeight;
  return Math.max(40, Math.min(MAX_LINES, Math.round(area / 28000)));
}

const STRING_WAVES = [
  { amp: 118, kx: 0.0022, ky: 0.0015, omega: 0.27, phase: 0.25 },
  { amp: 86, kx: -0.0017, ky: 0.0028, omega: -0.21, phase: 1.35 },
  { amp: 64, kx: 0.0031, ky: -0.0019, omega: 0.16, phase: 2.55 },
];

type StringVelocity = {
  vx: number;
  vy: number;
  speed: number;
};

function stringVelocity(x: number, y: number): StringVelocity {
  let dPsiDx = 0;
  let dPsiDy = 0;
  for (const wave of STRING_WAVES) {
    const angle = wave.kx * x + wave.ky * y + wave.omega * stringTime + wave.phase;
    const c = Math.cos(angle);
    dPsiDx += wave.amp * wave.kx * c;
    dPsiDy += wave.amp * wave.ky * c;
  }
  const pace = Math.min(cssWidth, cssHeight) / 640;
  let vx = (dPsiDy * wallEnvelope(x, cssWidth) * 9.5 + 2.4) * pace;
  let vy = -dPsiDx * wallEnvelope(y, cssHeight) * 7.2 * pace;
  if (fluid) {
    const sample = sampleFluid(fluid, x, y);
    vx += sample.u * (cssWidth / Math.max(fluid.n, 1)) * 1.8;
    vy += sample.v * (cssHeight / Math.max(fluid.n, 1)) * 1.8;
  }
  return { vx, vy, speed: Math.hypot(vx, vy) };
}

function trailIndex(line: number, sample: number): number {
  return line * TRAIL + sample;
}

function writeTrailSample(line: number, sample: number, x: number, y: number, speed: number): void {
  const id = trailIndex(line, sample);
  trailX[id] = x;
  trailY[id] = y;
  trailSpeed[id] = speed;
}

function seedLine(index: number): void {
  spawnSerial += 1;
  const cols = Math.max(4, Math.ceil(Math.sqrt((lineCount * cssWidth) / Math.max(cssHeight, 1))));
  const rows = Math.max(3, Math.ceil(lineCount / cols));
  const col = index % cols;
  const row = Math.floor(index / cols) % rows;
  const padX = cssWidth * 0.08;
  const padY = cssHeight * 0.08;
  const jx = hash01(index * 19.7 + spawnSerial * 3.1) - 0.5;
  const jy = hash01(index * 41.3 + spawnSerial * 7.9) - 0.5;
  const x = padX + ((col + 0.5 + jx * 0.5) / cols) * (cssWidth - padX * 2);
  const y = padY + ((row + 0.5 + jy * 0.5) / rows) * (cssHeight - padY * 2);
  headX[index] = x;
  headY[index] = y;
  lineAge[index] = 0;
  lineLife[index] = 180 + Math.floor(hash01(index * 13.1 + spawnSerial) * 90);
  lineWarm[index] = hash01(index * 5.7 + spawnSerial * 1.3) > 0.84 ? 1 : 0;
}

function seedAllLines(): void {
  lineCount = activeLineCount();
  for (let i = 0; i < MAX_LINES; i += 1) {
    if (i < lineCount) {
      seedLine(i);
    } else {
      lineAge[i] = 0;
      lineLife[i] = 0;
      headX[i] = -40;
      headY[i] = -40;
    }
  }
}

function stepStrings(): void {
  stringTime += FIXED_DT;
  for (let i = 0; i < lineCount; i += 1) {
    lineAge[i] += 1;
    const vel = stringVelocity(headX[i], headY[i]);
    const nx = headX[i] + vel.vx * 0.55;
    const ny = headY[i] + vel.vy * 0.55;
    headX[i] = nx;
    headY[i] = ny;
    if (
      lineAge[i] >= lineLife[i] ||
      nx < cssWidth * 0.04 ||
      ny < cssHeight * 0.04 ||
      nx > cssWidth * 0.96 ||
      ny > cssHeight * 0.96
    ) {
      seedLine(i);
    }
  }
}

function tintForSpeed(speed: number, warm: boolean, out: Color): void {
  const t = Math.min(1, speed / 16);
  if (warm) {
    out.setRGB(0.86 + t * 0.1, 0.58 + t * 0.16, 0.3 + t * 0.1);
    return;
  }
  if (t < 0.45) {
    out.setRGB(0.46 + t * 0.16, 0.68 + t * 0.16, 0.96);
    return;
  }
  out.setRGB(0.72 + t * 0.14, 0.58 + t * 0.16, 0.98);
}

function updateCamera(): void {
  if (!camera) {
    return;
  }
  camera.left = -cssWidth * 0.5;
  camera.right = cssWidth * 0.5;
  camera.top = cssHeight * 0.5;
  camera.bottom = -cssHeight * 0.5;
  camera.updateProjectionMatrix();
}

function resizeCanvas(): void {
  if (!canvas || !renderer) {
    return;
  }
  const rect = canvas.getBoundingClientRect();
  cssWidth = Math.max(1, Math.round(rect.width));
  cssHeight = Math.max(1, Math.round(rect.height));
  renderer.setPixelRatio(capDpr());
  renderer.setSize(cssWidth, cssHeight, false);
  updateCamera();
  if (flow) {
    resizeFlow(flow, cssWidth, cssHeight);
  } else {
    flow = createFlow(cssWidth, cssHeight, START_GRAINS, 19);
  }
  if (fluid) {
    resizeFluidWorld(fluid, cssWidth, cssHeight);
  } else {
    fluid = createFluid(cssWidth, cssHeight, FLUID_N_MAX);
  }
  ensureDyeSurface();
  seedAllLines();
  notifyControls();
}

function buildScenes(): void {
  grainScene = new Scene();
  grainScene.background = new Color(CHARCOAL);
  grainScene.add(new HemisphereLight(0xb9c6de, 0x1a1c22, 0.72));
  grainScene.add(new AmbientLight(0x6d7688, 0.28));
  const key = new DirectionalLight(0xfff4e8, 1.18);
  key.position.set(-70, 90, 120);
  grainScene.add(key);
  const rim = new DirectionalLight(0x7aa2ff, 0.42);
  rim.position.set(80, -30, 70);
  grainScene.add(rim);

  const geometry = new SphereGeometry(1, 18, 14);
  const material = new MeshPhysicalMaterial({
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.82,
    clearcoatRoughness: 0.16,
    color: 0xffffff,
  });
  grainMesh = new InstancedMesh(geometry, material, MAX_GRAINS);
  grainMesh.frustumCulled = false;
  grainScene.add(grainMesh);

  fluidScene = new Scene();
  fluidScene.background = new Color(CHARCOAL);
  ensureDyeSurface();
  let indexCursor = 0;
  for (let line = 0; line < MAX_LINES; line += 1) {
    const base = line * TRAIL * VERTS_PER_SAMPLE;
    for (let s = 0; s < TRAIL - 1; s += 1) {
      const a = base + s * VERTS_PER_SAMPLE;
      const b = a + VERTS_PER_SAMPLE;
      for (let edge = 0; edge < 3; edge += 1) {
        ribbonIndices[indexCursor] = a + edge;
        ribbonIndices[indexCursor + 1] = a + edge + 1;
        ribbonIndices[indexCursor + 2] = b + edge;
        ribbonIndices[indexCursor + 3] = a + edge + 1;
        ribbonIndices[indexCursor + 4] = b + edge + 1;
        ribbonIndices[indexCursor + 5] = b + edge;
        indexCursor += 6;
      }
    }
  }
  const ribbonGeometry = new BufferGeometry();
  ribbonGeometry.setAttribute("position", new BufferAttribute(ribbonPositions, 3));
  ribbonGeometry.setAttribute("color", new BufferAttribute(ribbonColors, 3));
  ribbonGeometry.setIndex(new BufferAttribute(ribbonIndices, 1));
  const ribbonMaterial = new MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: AdditiveBlending,
    depthWrite: false,
    side: DoubleSide,
  });
  streamlines = new Mesh(ribbonGeometry, ribbonMaterial);
  streamlines.frustumCulled = false;
  fluidScene.add(streamlines);
}

function ensureDyeSurface(): void {
  if (!fluid || !fluidScene) {
    return;
  }
  const size = DYE_TEX_SIZE;
  if (dyeTexture && dyeImage && dyeImage.width === size) {
    return;
  }
  dyeImage = new ImageData(size, size);
  dyePixels = dyeImage.data;
  dyeTexture = new DataTexture(dyePixels, size, size, RGBAFormat);
  dyeTexture.minFilter = LinearFilter;
  dyeTexture.magFilter = LinearFilter;
  dyeTexture.flipY = true;
  dyeTexture.needsUpdate = true;
  if (dyeMesh) {
    fluidScene.remove(dyeMesh);
    dyeMesh.geometry.dispose();
    const material = dyeMesh.material;
    if (!Array.isArray(material)) {
      material.dispose();
    }
  }
  dyeMesh = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({ map: dyeTexture, depthWrite: false }),
  );
  dyeMesh.frustumCulled = false;
  fluidScene.add(dyeMesh);
}

function drawGrain(): void {
  if (!renderer || !camera || !grainScene || !grainMesh || !flow) {
    return;
  }
  const radius = flow.radius;
  for (let i = 0; i < flow.count; i += 1) {
    dummy.position.set(worldX(flow.x[i]), worldY(flow.y[i]), 0);
    dummy.scale.setScalar(radius);
    const speed = grainSpeed(flow, i);
    const t = Math.min(0.999, speed / 3.4);
    grainColor.setHSL(0.08 + t * 0.62, 0.58, 0.48 + t * 0.08);
    grainMesh.setColorAt(i, grainColor);
    dummy.updateMatrix();
    grainMesh.setMatrixAt(i, dummy.matrix);
  }
  grainMesh.count = flow.count;
  grainMesh.instanceMatrix.needsUpdate = true;
  if (grainMesh.instanceColor) {
    grainMesh.instanceColor.needsUpdate = true;
  }
  renderer.render(grainScene, camera);
}

function writeRibbonVertex(
  cursor: number,
  x: number,
  y: number,
  color: Color,
): void {
  const p = cursor * 3;
  ribbonPositions[p] = worldX(x);
  ribbonPositions[p + 1] = worldY(y);
  ribbonPositions[p + 2] = 0;
  ribbonColors[p] = color.r;
  ribbonColors[p + 1] = color.g;
  ribbonColors[p + 2] = color.b;
}

function drawStrings(): void {
  if (!renderer || !camera || !fluidScene || !streamlines) {
    return;
  }
  if (dyeMesh) {
    dyeMesh.visible = false;
  }
  streamlines.visible = true;
  const color = grainColor;
  const scale = Math.max(1, Math.min(cssWidth, cssHeight) / 780);
  const stepPx = Math.min(cssWidth, cssHeight) / 96;
  for (let i = 0; i < MAX_LINES; i += 1) {
    const live = i < lineCount;
    const fadeIn = live ? Math.min(1, lineAge[i] / 12) : 0;
    const fadeOut = live ? Math.min(1, (lineLife[i] - lineAge[i]) / 18) : 0;
    const lifeFade = fadeIn * fadeOut;
    const warm = lineWarm[i] === 1;
    let x = headX[i];
    let y = headY[i];
    for (let s = 0; s < TRAIL; s += 1) {
      const vel = stringVelocity(x, y);
      writeTrailSample(i, s, x, y, vel.speed);
      if (!live || vel.speed < 0.05) {
        for (let rest = s + 1; rest < TRAIL; rest += 1) {
          writeTrailSample(i, rest, x, y, 0);
        }
        break;
      }
      const mag = Math.max(vel.speed, 1e-4);
      const mid = stringVelocity(x + (vel.vx / mag) * stepPx * 0.5, y + (vel.vy / mag) * stepPx * 0.5);
      const midMag = Math.max(mid.speed, 1e-4);
      x += (mid.vx / midMag) * stepPx;
      y += (mid.vy / midMag) * stepPx;
    }

    const base = i * TRAIL * VERTS_PER_SAMPLE;
    for (let s = 0; s < TRAIL; s += 1) {
      const id = trailIndex(i, s);
      const prev = trailIndex(i, Math.max(0, s - 1));
      const next = trailIndex(i, Math.min(TRAIL - 1, s + 1));
      let tx = trailX[next] - trailX[prev];
      let ty = trailY[next] - trailY[prev];
      const len = Math.hypot(tx, ty);
      if (len > 1e-4) {
        tx /= len;
        ty /= len;
      } else {
        tx = 1;
        ty = 0;
      }
      const along = s / (TRAIL - 1);
      const fade = 1 - along;
      const core = (1.05 + fade * 0.35) * scale;
      const halo = core * 2.35;
      const nx = -ty;
      const ny = tx;
      const px = Number.isFinite(trailX[id]) ? trailX[id] : -40;
      const py = Number.isFinite(trailY[id]) ? trailY[id] : -40;
      tintForSpeed(trailSpeed[id], warm, color);
      color.multiplyScalar((0.28 + fade * 0.72) * lifeFade);
      glowColor.copy(color).multiplyScalar(0.22);
      const cursor = base + s * VERTS_PER_SAMPLE;
      writeRibbonVertex(cursor, px + nx * halo, py + ny * halo, glowColor);
      writeRibbonVertex(cursor + 1, px + nx * core, py + ny * core, color);
      writeRibbonVertex(cursor + 2, px - nx * core, py - ny * core, color);
      writeRibbonVertex(cursor + 3, px - nx * halo, py - ny * halo, glowColor);
    }
  }
  const position = streamlines.geometry.getAttribute("position");
  const colors = streamlines.geometry.getAttribute("color");
  position.needsUpdate = true;
  colors.needsUpdate = true;
  renderer.render(fluidScene, camera);
}

function drawDye(): void {
  if (!renderer || !camera || !fluidScene || !fluid || !dyeMesh || !dyeTexture || !dyeImage) {
    return;
  }
  ensureDyeSurface();
  if (!dyeImage || !dyeTexture || !dyeMesh) {
    return;
  }
  writeDyeImage(fluid, dyeImage);
  dyeTexture.needsUpdate = true;
  if (streamlines) {
    streamlines.visible = false;
  }
  dyeMesh.visible = true;
  dyeMesh.scale.set(cssWidth, cssHeight, 1);
  renderer.render(fluidScene, camera);
}

function dropGrainQuality(): void {
  qualityDropped = true;
  drawSkip = 2;
}

function dropFluidQuality(): void {
  if (!fluid) {
    return;
  }
  qualityDropped = true;
  drawSkip = 2;
  if (mode === "fluid") {
    fluid = shrinkFluid(fluid);
    ensureDyeSurface();
  }
}

function applyBudget(cost: number): void {
  if (cost <= FRAME_BUDGET_MS) {
    return;
  }
  if (mode === "grain") {
    dropGrainQuality();
  } else {
    dropFluidQuality();
  }
}

function frame(ts: number): void {
  if (!running || !renderer) {
    return;
  }
  if (lastTs === 0) {
    lastTs = ts;
  }
  const dtMs = Math.min(48, ts - lastTs);
  lastTs = ts;
  acc += dtMs / 1000;

  const t0 = performance.now();
  let steps = 0;
  while (acc >= FIXED_DT && steps < 3) {
    if (mode === "grain" && flow) {
      stepFlow(flow, pointer);
    } else if (mode === "fluid" && fluid) {
      stepFluid(fluid, fluidPointer);
      fluidPointer.dx *= 0.4;
      fluidPointer.dy *= 0.4;
    } else if (mode === "strings") {
      if (fluid && fluidPointer.active) {
        stepFluid(fluid, fluidPointer);
        fluidPointer.dx *= 0.4;
        fluidPointer.dy *= 0.4;
      }
      stepStrings();
    }
    acc -= FIXED_DT;
    steps += 1;
  }

  frameIndex += 1;
  if (frameIndex % drawSkip === 0) {
    if (mode === "grain") {
      drawGrain();
    } else if (mode === "strings") {
      drawStrings();
    } else {
      drawDye();
    }
  }

  const cost = performance.now() - t0;
  if (mode === "grain") {
    grainFrameMs = cost;
  } else {
    fluidFrameMs = cost;
  }
  if (frameIndex > 45) {
    if (cost > FRAME_BUDGET_MS) {
      overBudgetFrames += 1;
    } else {
      overBudgetFrames = 0;
    }
    if (overBudgetFrames >= 10) {
      applyBudget(cost);
      overBudgetFrames = 0;
    }
  }
  pointer.active = false;
  fluidPointer.active = false;
  publishStats();
  requestAnimationFrame(frame);
}

function canvasPoint(event: PointerEvent): { x: number; y: number } {
  if (!canvas) {
    return { x: 0, y: 0 };
  }
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * cssWidth,
    y: ((event.clientY - rect.top) / rect.height) * cssHeight,
  };
}

function onPointer(event: PointerEvent): void {
  const point = canvasPoint(event);
  pointer.x = point.x;
  pointer.y = point.y;
  pointer.active = true;
  if (Number.isFinite(lastPointerX) && Number.isFinite(lastPointerY)) {
    fluidPointer.dx = point.x - lastPointerX;
    fluidPointer.dy = point.y - lastPointerY;
  } else {
    fluidPointer.dx = 0;
    fluidPointer.dy = 0;
  }
  fluidPointer.x = point.x;
  fluidPointer.y = point.y;
  fluidPointer.active = true;
  lastPointerX = point.x;
  lastPointerY = point.y;
}

function bindToggleFallback(): void {
  const toggle = document.getElementById("mode-toggle");
  if (!toggle) {
    return;
  }
  toggle.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const button = target.closest("button");
    const next = button?.dataset.mode;
    if (next === "grain" || next === "strings" || next === "fluid") {
      setMode(next);
    }
  });
}

export function startSplash(): void {
  if (running) {
    return;
  }
  const node = document.getElementById("splash-canvas");
  if (!(node instanceof HTMLCanvasElement)) {
    throw new Error("Splash canvas #splash-canvas was not found");
  }
  canvas = node;
  renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(CHARCOAL, 1);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  camera = new OrthographicCamera(-1, 1, 1, -1, -200, 200);
  camera.position.set(0, 0, 80);
  buildScenes();
  resizeCanvas();
  bindToggleFallback();
  canvas.addEventListener("pointermove", onPointer);
  canvas.addEventListener("pointerdown", onPointer);
  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
    fluidPointer.active = false;
    lastPointerX = Number.NaN;
    lastPointerY = Number.NaN;
  });
  window.addEventListener("resize", resizeCanvas);
  running = true;
  publishStats();
  requestAnimationFrame(frame);
}
