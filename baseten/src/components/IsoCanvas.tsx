import { createEffect } from "solid-js";
import { prefersReducedMotion } from "../motion/reduced";

export type IsoVariant =
  | "hero"
  | "buildings"
  | "city"
  | "library"
  | "metrics"
  | "grid"
  | "tile";

type IsoCanvasProps = {
  variant: IsoVariant;
  seed?: number;
  class?: string;
};

const PALETTE = ["#f4c7ef", "#d7face", "#c9efb8", "#f7d7b0", "#cfe4ff", "#bfe8a8", "#9ad67a", "#19e76e", "#1f1f1f", "#ecefe8"];

function hash(seed: number, index: number): number {
  const x = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function project(x: number, y: number, z: number, tile: number) {
  return {
    px: (x - y) * tile,
    py: (x + y) * tile * 0.5 - z * tile * 0.72,
  };
}

function face(
  ctx: CanvasRenderingContext2D,
  points: { px: number; py: number }[],
  fill: string,
) {
  ctx.beginPath();
  ctx.moveTo(points[0]!.px, points[0]!.py);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i]!.px, points[i]!.py);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawTile(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  x: number,
  y: number,
  z: number,
  h: number,
  tile: number,
  top: string,
  left: string,
  right: string,
) {
  const a = project(x, y, z + h, tile);
  const b = project(x + 1, y, z + h, tile);
  const c = project(x + 1, y + 1, z + h, tile);
  const d = project(x, y + 1, z + h, tile);
  const b0 = project(x + 1, y, z, tile);
  const c0 = project(x + 1, y + 1, z, tile);
  const d0 = project(x, y + 1, z, tile);
  face(ctx, [
    { px: originX + d.px, py: originY + d.py },
    { px: originX + d0.px, py: originY + d0.py },
    { px: originX + c0.px, py: originY + c0.py },
    { px: originX + c.px, py: originY + c.py },
  ], left);
  face(ctx, [
    { px: originX + b.px, py: originY + b.py },
    { px: originX + b0.px, py: originY + b0.py },
    { px: originX + c0.px, py: originY + c0.py },
    { px: originX + c.px, py: originY + c.py },
  ], right);
  face(ctx, [
    { px: originX + a.px, py: originY + a.py },
    { px: originX + b.px, py: originY + b.py },
    { px: originX + c.px, py: originY + c.py },
    { px: originX + d.px, py: originY + d.py },
  ], top);
}

function shade(hex: string, amount: number): string {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}

function drawDots(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = "#f7faf6";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "rgba(0,0,0,0.11)";
  for (let y = 8; y < height; y += 14) {
    for (let x = 8; x < width; x += 14) {
      ctx.beginPath();
      ctx.arc(x, y, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function layoutFor(variant: IsoVariant): { cols: number; rows: number; tile: number; lift: number } {
  switch (variant) {
    case "hero":
      return { cols: 12, rows: 7, tile: 34, lift: 0.55 };
    case "buildings":
      return { cols: 7, rows: 5, tile: 28, lift: 2.4 };
    case "city":
      return { cols: 14, rows: 8, tile: 30, lift: 2.8 };
    case "library":
      return { cols: 4, rows: 4, tile: 22, lift: 1.6 };
    case "metrics":
      return { cols: 10, rows: 4, tile: 32, lift: 3.2 };
    case "grid":
      return { cols: 8, rows: 6, tile: 28, lift: 1.1 };
    case "tile":
      return { cols: 4, rows: 3, tile: 18, lift: 1.4 };
    default: {
      const _exhaustive: never = variant;
      return _exhaustive;
    }
  }
}

function heroColor(noise: number): string {
  if (noise > 0.92) return "#1f1f1f";
  if (noise > 0.84) return "#f4c7ef";
  if (noise > 0.76) return "#cfe4ff";
  if (noise > 0.68) return "#f7d7b0";
  if (noise > 0.58) return "#19e76e";
  if (noise > 0.42) return "#bfe8a8";
  return "#d7face";
}

function drawBuilding(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  x: number,
  y: number,
  w: number,
  d: number,
  h: number,
  tile: number,
  top: string,
  left: string,
  right: string,
) {
  drawTile(ctx, originX, originY, x, y, 0, h, tile, top, left, right);
  for (let ix = 0; ix < w; ix += 1) {
    for (let iy = 0; iy < d; iy += 1) {
      if (ix === 0 && iy === 0) continue;
      drawTile(ctx, originX, originY, x + ix, y + iy, 0, h, tile, top, left, right);
    }
  }
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 1;
  const cols = Math.max(2, Math.round(w * 2));
  const rows = Math.max(3, Math.round(h));
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const p = project(x + w, y + d * ((col + 0.5) / cols), h * ((row + 0.45) / rows), tile);
      ctx.strokeRect(originX + p.px - 5, originY + p.py - 4, 8, 7);
    }
  }
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  variant: IsoVariant,
  seed: number,
  time: number,
) {
  drawDots(ctx, width, height);
  const shimmer = prefersReducedMotion() ? 0 : time;
  const originX = width * (variant === "library" ? 0.5 : 0.5);
  const originY = height * (variant === "hero" ? 0.38 : 0.58);

  if (variant === "hero" || variant === "metrics" || variant === "grid" || variant === "tile") {
    const { cols, rows, tile } = layoutFor(variant);
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const index = y * cols + x;
        const noise = hash(seed, index);
        const pulse = shimmer === 0 ? 0 : Math.sin(shimmer / 800 + index) * 0.03;
        const color = variant === "hero" ? heroColor(noise) : PALETTE[Math.floor(noise * PALETTE.length)] ?? "#d7face";
        const lift = variant === "metrics" ? 0.35 + noise * 2.4 : variant === "hero" ? 0.12 + pulse : 0.18 + (noise > 0.8 ? 0.5 : 0);
        drawTile(ctx, originX, originY, x - cols / 2, y - rows / 2, 0, lift, tile, color, shade(color, -22), shade(color, -10));
      }
    }
    return;
  }

  if (variant === "buildings" || variant === "library") {
    const tile = variant === "library" ? 22 : 34;
    const blocks = variant === "library"
      ? [
          { x: -1.2, y: -0.4, w: 1.4, d: 1.4, h: 1.1, top: "#f4c7ef" },
          { x: 0.4, y: 0.2, w: 1.6, d: 1.2, h: 1.8, top: "#19e76e" },
          { x: -0.2, y: 1.1, w: 1.2, d: 1.5, h: 0.8, top: "#cfe4ff" },
        ]
      : [
          { x: -2.4, y: -0.6, w: 1.6, d: 1.5, h: 2.6, top: "#5b3d86" },
          { x: -0.5, y: 0.2, w: 1.8, d: 1.6, h: 3.4, top: "#19e76e" },
          { x: 1.5, y: -0.2, w: 1.5, d: 1.4, h: 2.2, top: "#2f5d8c" },
          { x: 0.2, y: 1.6, w: 1.3, d: 1.2, h: 1.5, top: "#8a5a2b" },
        ];
    for (const block of blocks) {
      drawBuilding(ctx, originX, originY, block.x, block.y, block.w, block.d, block.h, tile, block.top, shade(block.top, -40), shade(block.top, -18));
    }
    return;
  }

  const tile = 28;
  const cityOriginY = height * 0.48;
  for (let y = 0; y < 7; y += 1) {
    for (let x = 0; x < 16; x += 1) {
      const noise = hash(seed, y * 16 + x);
      const h = 0.55 + noise * 1.8;
      const pale = noise > 0.5 ? "#e7eee4" : "#dfe8dc";
      drawTile(ctx, width * 0.5, cityOriginY, x - 8, y - 3.2, 0, h, tile, pale, "#cfd8cc", "#d7e0d4");
    }
  }
  const sparks = ["#f4c7ef", "#19e76e", "#3b82f6", "#f59e0b", "#a855f7"];
  sparks.forEach((color, index) => {
    const n = hash(seed, 80 + index);
    drawTile(ctx, width * 0.5, height * 0.48, -4 + index * 2.2, -1 + n * 3, 1.8, 0.45, 28, color, shade(color, -30), shade(color, -12));
  });
  ctx.strokeStyle = "rgba(40,40,40,0.35)";
  ctx.beginPath();
  ctx.moveTo(width * 0.12, height * 0.38);
  ctx.lineTo(width * 0.88, height * 0.66);
  ctx.stroke();
}

export function IsoCanvas(props: IsoCanvasProps) {
  let canvas: HTMLCanvasElement | undefined;
  let frame = 0;
  let visible = true;

  createEffect(
    () => ({ variant: props.variant, seed: props.seed ?? 1 }),
    ({ variant, seed }) => {
      const node = canvas;
      if (!node) return;
      const context = node.getContext("2d");
      if (!context) return;

      const resize = () => {
        const rect = node.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        node.width = Math.max(1, Math.floor(rect.width * dpr));
        node.height = Math.max(1, Math.floor(rect.height * dpr));
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const paint = (time: number) => {
        const rect = node.getBoundingClientRect();
        drawScene(context, rect.width, rect.height, variant, seed, time);
      };

      resize();
      paint(0);

      const observer = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      });
      observer.observe(node);

      const loop = (time: number) => {
        if (visible && !prefersReducedMotion()) paint(time);
        frame = window.requestAnimationFrame(loop);
      };
      if (!prefersReducedMotion()) frame = window.requestAnimationFrame(loop);

      const onResize = () => {
        resize();
        paint(0);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(node.parentElement ?? node);
      window.addEventListener("resize", onResize);

      return () => {
        observer.disconnect();
        resizeObserver.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
      };
    },
  );

  return (
    <span class={`iso-canvas ${props.class ?? ""}`}>
      <canvas
        ref={(element) => {
          canvas = element;
        }}
        aria-hidden="true"
      />
    </span>
  );
}
