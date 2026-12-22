#!/usr/bin/env python3
"""Offline Warp path tracer for the grain-flow sprite sheet."""

from __future__ import annotations

import argparse
import io
import time
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

import warp as wp

SPRITE_COUNT = 6
SPRITE_SIZE = 160
SPRITE_SPACING = 2.4
SAMPLES = 320
BOUNCES = 4
MAX_JPEG_BYTES = 250 * 1024

SPEED_ALBEDO = np.array(
    [
        [0.22, 0.38, 0.86],
        [0.18, 0.62, 0.74],
        [0.28, 0.72, 0.38],
        [0.90, 0.70, 0.22],
        [0.92, 0.42, 0.16],
        [0.96, 0.84, 0.48],
    ],
    dtype=np.float32,
)


def place_granules(count: int, radius: float, rng: np.random.Generator) -> np.ndarray:
    points = rng.uniform(-0.7, 0.7, size=(count, 2)).astype(np.float32)
    min_dist = radius * 2.15
    for _ in range(28):
        tree = cKDTree(points)
        pairs = tree.query_pairs(min_dist)
        if not pairs:
            break
        for i, j in pairs:
            delta = points[i] - points[j]
            dist = float(np.linalg.norm(delta))
            if dist < 1e-6:
                delta = rng.normal(0.0, 1.0, size=2).astype(np.float32)
                dist = float(np.linalg.norm(delta))
            push = 0.5 * (min_dist - dist) * (delta / dist)
            points[i] += push
            points[j] -= push
        points = np.clip(points, -0.95, 0.95)
    return points


def build_scene(rng: np.random.Generator) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    centers = []
    radii = []
    albedos = []
    for sprite in range(SPRITE_COUNT):
        origin_x = (sprite - (SPRITE_COUNT - 1) * 0.5) * SPRITE_SPACING
        local = place_granules(4, 0.16, rng)
        for k, (lx, ly) in enumerate(local):
            centers.append([origin_x + lx * 0.55, ly * 0.48, -0.42 - 0.04 * k])
            radii.append(0.13 + 0.02 * ((k + sprite) % 3))
            albedos.append(SPEED_ALBEDO[sprite] * 0.55)
        centers.append([origin_x, 0.0, 0.0])
        radii.append(0.46)
        albedos.append(SPEED_ALBEDO[sprite])
    return (
        np.asarray(centers, dtype=np.float32),
        np.asarray(radii, dtype=np.float32),
        np.asarray(albedos, dtype=np.float32),
    )


@wp.func
def ray_sphere(origin: wp.vec3, direction: wp.vec3, center: wp.vec3, radius: float) -> float:
    oc = origin - center
    b = wp.dot(oc, direction)
    c = wp.dot(oc, oc) - radius * radius
    disc = b * b - c
    if disc < 0.0:
        return -1.0
    root = wp.sqrt(disc)
    t = -b - root
    if t > 0.001:
        return t
    t = -b + root
    if t > 0.001:
        return t
    return -1.0


@wp.func
def closest_hit(
    origin: wp.vec3,
    direction: wp.vec3,
    bvh_id: wp.uint64,
    centers: wp.array[wp.vec3],
    radii: wp.array[float],
) -> wp.vec3:
    query = wp.bvh_query_ray(bvh_id, origin, direction)
    item = int(0)
    best_t = float(1.0e8)
    best_i = int(-1)
    while wp.bvh_query_next(query, item):
        t = ray_sphere(origin, direction, centers[item], radii[item])
        if t > 0.0 and t < best_t:
            best_t = t
            best_i = item
    return wp.vec3(best_t, float(best_i), 0.0)


@wp.func
def sky(direction: wp.vec3) -> wp.vec3:
    t = 0.5 * (direction[1] + 1.0)
    return wp.vec3(0.012, 0.011, 0.010) * (1.0 - t) + wp.vec3(0.035, 0.032, 0.028) * t


@wp.func
def cosine_hemisphere(normal: wp.vec3, rng_state: wp.uint32) -> wp.vec3:
    u1 = wp.randf(rng_state)
    u2 = wp.randf(rng_state)
    r = wp.sqrt(u1)
    theta = 6.28318530718 * u2
    x = r * wp.cos(theta)
    y = r * wp.sin(theta)
    z = wp.sqrt(wp.max(0.0, 1.0 - u1))
    tangent = wp.vec3(1.0, 0.0, 0.0)
    if wp.abs(normal[0]) > 0.9:
        tangent = wp.vec3(0.0, 1.0, 0.0)
    bitangent = wp.normalize(wp.cross(normal, tangent))
    tangent = wp.cross(bitangent, normal)
    return wp.normalize(tangent * x + bitangent * y + normal * z)


@wp.kernel
def pathtrace(
    width: int,
    height: int,
    samples: int,
    bounces: int,
    cam_pos: wp.vec3,
    cam_target: wp.vec3,
    aperture: float,
    focus_dist: float,
    bvh_id: wp.uint64,
    centers: wp.array[wp.vec3],
    radii: wp.array[float],
    albedos: wp.array[wp.vec3],
    pixels: wp.array[wp.vec3],
):
    tid = wp.tid()
    x = tid % width
    y = tid // width
    forward = wp.normalize(cam_target - cam_pos)
    right = wp.normalize(wp.cross(forward, wp.vec3(0.0, 1.0, 0.0)))
    up = wp.cross(right, forward)
    aspect = float(width) / float(height)
    color = wp.vec3(0.0, 0.0, 0.0)
    rng_state = wp.rand_init(wp.int32(tid), wp.int32(17))
    sample = int(0)

    while sample < samples:
        sample = sample + 1
        jx = wp.randf(rng_state)
        jy = wp.randf(rng_state)
        u = ((float(x) + jx) / float(width) * 2.0 - 1.0) * aspect
        v = 1.0 - (float(y) + jy) / float(height) * 2.0
        direction = wp.normalize(forward * 1.35 + right * u + up * v)
        origin = cam_pos

        lens_r = aperture * wp.sqrt(wp.randf(rng_state))
        lens_a = 6.28318530718 * wp.randf(rng_state)
        lens = right * (lens_r * wp.cos(lens_a)) + up * (lens_r * wp.sin(lens_a))
        focus = origin + direction * focus_dist
        origin = origin + lens
        direction = wp.normalize(focus - origin)

        throughput = wp.vec3(1.0, 1.0, 1.0)
        radiance = wp.vec3(0.0, 0.0, 0.0)
        bounce = int(0)
        while bounce < bounces:
            bounce = bounce + 1
            hit = closest_hit(origin, direction, bvh_id, centers, radii)
            t = hit[0]
            index = int(hit[1])
            if index < 0:
                radiance += wp.cw_mul(throughput, sky(direction))
                break
            point = origin + direction * t
            normal = wp.normalize(point - centers[index])
            albedo = albedos[index]
            view = wp.normalize(origin - point)
            light_dir = wp.normalize(wp.vec3(-0.28, 0.82, 0.5))
            ndotl = wp.max(0.0, wp.dot(normal, light_dir))
            half = wp.normalize(light_dir + view)
            spec = wp.pow(wp.max(0.0, wp.dot(normal, half)), 72.0)
            rim = wp.pow(1.0 - wp.max(0.0, wp.dot(normal, view)), 2.4)
            shade = wp.cw_mul(throughput, albedo) * (0.10 + 0.78 * ndotl)
            highlight = wp.vec3(1.0, 0.96, 0.88) * (spec * 0.85 + rim * 0.12)
            radiance += shade + wp.cw_mul(throughput, highlight)
            throughput = wp.cw_mul(throughput, albedo) * 0.72
            origin = point + normal * 0.002
            direction = cosine_hemisphere(normal, rng_state)
        color += radiance

    pixels[tid] = color / float(samples)


def to_image(pixels: np.ndarray, width: int, height: int) -> Image.Image:
    rgb = np.clip(pixels.reshape(height, width, 3), 0.0, None)
    rgb = 1.0 - np.exp(-rgb * 1.35)
    rgb = np.power(np.clip(rgb, 0.0, 1.0), 0.92)
    luma = rgb.max(axis=2, keepdims=True)
    rgb = np.where(luma < 0.018, 0.0, rgb)
    bytes_rgb = np.clip(rgb * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(bytes_rgb, mode="RGB")


def save_jpeg(image: Image.Image, path: Path) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    quality = 92
    payload = b""
    while quality >= 40:
        buffer = io.BytesIO()
        image.save(buffer, format="JPEG", quality=quality, optimize=True)
        payload = buffer.getvalue()
        if len(payload) <= MAX_JPEG_BYTES:
            break
        quality -= 6
    path.write_bytes(payload)
    return len(payload)


def render(output: Path, device: str | None) -> None:
    wp.init()
    chosen = device or ("cuda" if wp.is_cuda_available() else "cpu")
    rng = np.random.default_rng(11)
    centers, radii, albedos = build_scene(rng)
    lowers = centers - radii[:, None] - 0.002
    uppers = centers + radii[:, None] + 0.002

    tile = SPRITE_SIZE
    width = SPRITE_COUNT * tile
    height = tile
    start = time.perf_counter()
    sheet = np.zeros((height, width, 3), dtype=np.float32)
    with wp.ScopedDevice(chosen):
        center_arr = wp.array(centers, dtype=wp.vec3)
        radius_arr = wp.array(radii, dtype=wp.float32)
        albedo_arr = wp.array(albedos, dtype=wp.vec3)
        bvh = wp.Bvh(
            lowers=wp.array(lowers, dtype=wp.vec3),
            uppers=wp.array(uppers, dtype=wp.vec3),
        )
        pixels = wp.zeros(tile * tile, dtype=wp.vec3)
        for sprite in range(SPRITE_COUNT):
            origin_x = (sprite - (SPRITE_COUNT - 1) * 0.5) * SPRITE_SPACING
            cam = wp.vec3(origin_x, 0.04, 1.18)
            target = wp.vec3(origin_x, 0.0, 0.0)
            wp.launch(
                pathtrace,
                dim=tile * tile,
                inputs=[
                    tile,
                    tile,
                    SAMPLES,
                    BOUNCES,
                    cam,
                    target,
                    0.028,
                    1.18,
                    bvh.id,
                    center_arr,
                    radius_arr,
                    albedo_arr,
                ],
                outputs=[pixels],
            )
            wp.synchronize()
            sheet[:, sprite * tile : (sprite + 1) * tile, :] = pixels.numpy().reshape(
                tile, tile, 3
            )
        host = sheet.reshape(-1, 3)
    elapsed = time.perf_counter() - start
    image = to_image(host, width, height)
    arr = np.asarray(image).copy()
    yy, xx = np.ogrid[:tile, :tile]
    radius = tile * 0.48
    circle = (xx - (tile - 1) * 0.5) ** 2 + (yy - (tile - 1) * 0.5) ** 2 <= radius * radius
    for sprite in range(SPRITE_COUNT):
        cell = arr[:, sprite * tile : (sprite + 1) * tile]
        cell[~circle] = 0
    image = Image.fromarray(arr, mode="RGB")
    size = save_jpeg(image, output)
    print(f"device={chosen}")
    print(f"seconds={elapsed:.3f}")
    print(f"jpeg_bytes={size}")
    print(f"output={output}")
    if size > MAX_JPEG_BYTES:
        raise SystemExit(f"JPEG is {size} bytes, over {MAX_JPEG_BYTES}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Render grainflow sprites with NVIDIA Warp")
    parser.add_argument(
        "--output",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "public" / "sprites.jpg",
    )
    parser.add_argument("--device", default=None)
    args = parser.parse_args()
    render(args.output, args.device)


if __name__ == "__main__":
    main()
