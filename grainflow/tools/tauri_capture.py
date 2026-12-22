#!/usr/bin/env python3
"""Capture Grainflow splash frames from a running Tauri WebKit inspector."""

from __future__ import annotations

import base64
import json
import time
from pathlib import Path

import websocket

WS_URL = "ws://127.0.0.1:19230/socket/1/1/WebPage"
OUT = Path("/tmp")


class Inspector:
    def __init__(self) -> None:
        self.ws = websocket.create_connection(WS_URL, timeout=10)
        created = json.loads(self.ws.recv())
        if created.get("method") != "Target.targetCreated":
            raise RuntimeError(created)
        self.target = created["params"]["targetInfo"]["targetId"]
        self.seq = 1
        self.inner = 1

    def _recv_until(self, pred, timeout=8.0):
        deadline = time.time() + timeout
        while time.time() < deadline:
            self.ws.settimeout(max(0.1, deadline - time.time()))
            try:
                data = json.loads(self.ws.recv())
            except Exception:
                continue
            if pred(data):
                return data
        raise TimeoutError("inspector wait")

    def command(self, method: str, params: dict | None = None):
        inner_id = self.inner
        self.inner += 1
        outer_id = self.seq
        self.seq += 1
        inner = json.dumps({"id": inner_id, "method": method, "params": params or {}})
        self.ws.send(
            json.dumps(
                {
                    "id": outer_id,
                    "method": "Target.sendMessageToTarget",
                    "params": {"targetId": self.target, "message": inner},
                }
            )
        )

        def is_inner(data):
            if data.get("method") != "Target.dispatchMessageFromTarget":
                return False
            payload = json.loads(data["params"]["message"])
            return payload.get("id") == inner_id

        outer = None
        while outer is None or outer.get("id") != outer_id:
            data = json.loads(self.ws.recv())
            if data.get("id") == outer_id:
                outer = data
        if "error" in outer:
            raise RuntimeError(outer["error"])
        dispatched = self._recv_until(is_inner)
        payload = json.loads(dispatched["params"]["message"])
        if "error" in payload:
            raise RuntimeError(payload["error"])
        return payload.get("result")

    def eval(self, expression: str):
        result = self.command(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True},
        )
        if result.get("exceptionDetails"):
            raise RuntimeError(result["exceptionDetails"])
        return result["result"].get("value")

    def screenshot(self, path: Path) -> None:
        result = self.command("Page.captureScreenshot", {"format": "png"})
        path.write_bytes(base64.b64decode(result["data"]))
        print("wrote", path, path.stat().st_size)


def sample_frames(insp: Inspector, seconds: float) -> dict:
    samples = []
    end = time.time() + seconds
    while time.time() < end:
        stats = insp.eval("window.__grainflow || null")
        if stats:
            samples.append(stats)
        time.sleep(0.12)
    ms = [s.get("frameMs", 0) for s in samples if s]
    grains = [s.get("grains", 0) for s in samples if s]
    modes = [s.get("mode") for s in samples if s]
    return {
        "samples": len(ms),
        "avg": round(sum(ms) / len(ms), 3) if ms else None,
        "p95": round(sorted(ms)[int(0.95 * (len(ms) - 1))], 3) if ms else None,
        "max": round(max(ms), 3) if ms else None,
        "grains": grains[-1] if grains else None,
        "mode": modes[-1] if modes else None,
        "last": samples[-1] if samples else None,
    }


def main() -> None:
    insp = Inspector()
    insp.command("Runtime.enable")
    insp.command("Page.enable")
    print(
        "ready",
        insp.eval(
            "JSON.stringify({title: document.title, href: location.href, stats: window.__grainflow, inner:[innerWidth,innerHeight], dpr: devicePixelRatio})"
        ),
    )
    time.sleep(0.8)
    insp.screenshot(OUT / "grainflow-tauri-grain.png")
    print("grain", sample_frames(insp, 2.0))
    insp.eval("document.querySelector('button[data-mode=\"fluid\"]')?.click()")
    time.sleep(1.2)
    insp.screenshot(OUT / "grainflow-tauri-fluid.png")
    print("fluid", sample_frames(insp, 2.0))
    insp.eval("document.querySelector('button[data-mode=\"grain\"]')?.click()")
    print("back", insp.eval("JSON.stringify(window.__grainflow)"))
    insp.ws.close()


if __name__ == "__main__":
    main()
