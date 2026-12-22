#!/usr/bin/env python3
import base64
import json
import subprocess
import time
import urllib.request

import websocket

CHROME = "/usr/bin/google-chrome-stable"
PORT = 9224
URL = "http://localhost:5175/"


def wait_debug():
    for _ in range(60):
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version", timeout=0.4) as r:
                return json.loads(r.read().decode())
        except Exception:
            time.sleep(0.1)
    raise SystemExit("chrome debug port did not open")


def page_ws():
    with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/list", timeout=2) as r:
        tabs = json.loads(r.read().decode())
    for tab in tabs:
        if tab.get("type") == "page" and tab.get("webSocketDebuggerUrl"):
            return tab["webSocketDebuggerUrl"]
    raise SystemExit(f"no page tab: {tabs}")


class Cdp:
    def __init__(self, url: str):
        self.ws = websocket.create_connection(url, timeout=10)
        self.n = 0

    def call(self, method, params=None, timeout=20):
        self.n += 1
        msg_id = self.n
        self.ws.send(json.dumps({"id": msg_id, "method": method, "params": params or {}}))
        deadline = time.time() + timeout
        while time.time() < deadline:
            data = json.loads(self.ws.recv())
            if data.get("id") == msg_id:
                if "error" in data:
                    raise RuntimeError(data["error"])
                return data.get("result", {})
        raise TimeoutError(method)

    def eval(self, expression, await_promise=False):
        result = self.call(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": await_promise},
        )
        return result.get("result", {}).get("value")


def sample(cdp: Cdp, ms=1400):
    expr = f"""
    new Promise((resolve) => {{
      const samples = [];
      const start = performance.now();
      function tick() {{
        const s = window.__grainflow;
        if (s && s.frameMs > 0) samples.push(s.frameMs);
        if (performance.now() - start < {ms}) requestAnimationFrame(tick);
        else {{
          const sorted = samples.slice().sort((a,b)=>a-b);
          const avg = samples.reduce((a,b)=>a+b,0) / Math.max(samples.length, 1);
          resolve({{
            frames: samples.length,
            avg,
            p50: sorted[Math.floor(sorted.length*0.5)] || 0,
            p95: sorted[Math.floor(sorted.length*0.95)] || 0,
            max: sorted[sorted.length-1] || 0,
            stats: window.__grainflow,
            canvas: (() => {{
              const c = document.getElementById('splash-canvas');
              return c ? {{ cssW: c.clientWidth, cssH: c.clientHeight, w: c.width, h: c.height }} : null;
            }})(),
            viewport: {{ w: window.innerWidth, h: window.innerHeight }}
          }});
        }}
      }}
      requestAnimationFrame(tick);
    }})
    """
    return cdp.eval(expr, await_promise=True)


def shot(cdp: Cdp, path: str):
    data = cdp.call("Page.captureScreenshot", {"format": "png"})
    open(path, "wb").write(base64.b64decode(data["data"]))


def main():
    proc = subprocess.Popen(
        [
            CHROME,
            f"--remote-debugging-port={PORT}",
            "--user-data-dir=/tmp/grainflow-chrome-preview",
            "--no-first-run",
            "--no-default-browser-check",
            "--window-size=880,640",
            "--disable-background-timer-throttling",
            "--disable-renderer-backgrounding",
            "--disable-backgrounding-occluded-windows",
            URL,
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        wait_debug()
        time.sleep(1.4)
        cdp = Cdp(page_ws())
        cdp.call("Runtime.enable")
        cdp.call("Page.enable")
        time.sleep(0.8)
        print("layout", cdp.eval("JSON.stringify({stats: window.__grainflow, inner:[innerWidth,innerHeight], canvas:[document.getElementById('splash-canvas').clientWidth, document.getElementById('splash-canvas').clientHeight]})"))
        print("unthrottled_grain", json.dumps(sample(cdp)))
        shot(cdp, "/tmp/grainflow-preview-grain.png")
        cdp.eval("document.querySelector('button[data-mode=fluid]').click()")
        time.sleep(0.6)
        print("unthrottled_fluid", json.dumps(sample(cdp)))
        shot(cdp, "/tmp/grainflow-preview-fluid.png")
        cdp.eval("document.querySelector('button[data-mode=grain]').click()")
        time.sleep(0.4)
        cdp.call("Emulation.setCPUThrottlingRate", {"rate": 6})
        time.sleep(0.8)
        print("throttled_grain", json.dumps(sample(cdp, 1800)))
        shot(cdp, "/tmp/grainflow-preview-grain-6x.png")
        cdp.eval("document.querySelector('button[data-mode=fluid]').click()")
        time.sleep(0.5)
        print("throttled_fluid", json.dumps(sample(cdp, 1800)))
        shot(cdp, "/tmp/grainflow-preview-fluid-6x.png")
        cdp.call("Emulation.setCPUThrottlingRate", {"rate": 1})
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=3)
        except Exception:
            proc.kill()


if __name__ == "__main__":
    main()
