#!/usr/bin/env python3
import json
import websocket

ws = websocket.create_connection("ws://127.0.0.1:19230/socket/1/1/WebPage", timeout=5)
created = json.loads(ws.recv())
print("created", created)
target = created["params"]["targetInfo"]["targetId"]

def send(method, params=None, msg_id=1):
    ws.send(json.dumps({"id": msg_id, "method": method, "params": params or {}}))
    while True:
        data = json.loads(ws.recv())
        print("msg", json.dumps(data)[:500])
        if data.get("id") == msg_id:
            return data

inner = json.dumps({"id": 7, "method": "Runtime.evaluate", "params": {"expression": "document.title", "returnByValue": True}})
send("Target.sendMessageToTarget", {"targetId": target, "message": inner}, 2)
send("Target.sendMessageToTarget", {"targetId": target, "message": json.dumps({"id": 8, "method": "Runtime.enable"})}, 3)
ws.close()
