"""LAN server for Gubby's Questionie (Radmin VPN, Hamachi, home Wi-Fi).

Run:  python server.py        then open the address it prints.
It serves the site and relays messages between the host and the players.
"""
import json
import socket
import sys
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
PUBLIC = {"/", "/index.html", "/style.css", "/script.js", "/gubby3d.js",
          "/workshop.js", "/relay.js", "/firebase-config.js", "/assets/gubby.mp3",
          "/assets/gubby.glb", "/assets/gubby.webp", "/assets/jolly.webp"}
PUBLIC |= {"/fonts/" + f.name for f in (ROOT / "fonts").iterdir()}
MAX_BODY = 12 * 1024 * 1024

boxes = {}  # (room, client id) -> pending messages
ready = threading.Condition()


def addresses():
    ips = set()
    try:
        ips.update(socket.gethostbyname_ex(socket.gethostname())[2])
    except OSError:
        pass
    ips = [ip for ip in ips if not ip.startswith("127.")]
    ips.sort(key=lambda ip: not ip.startswith("26."))  # Radmin VPN first
    return [f"http://{ip}:{PORT}" for ip in ips] or [f"http://localhost:{PORT}"]


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".webp": "image/webp", ".glb": "model/gltf-binary"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, *args):
        pass

    def reply(self, data, status=200):
        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/api/info":
            return self.reply({"urls": addresses()})
        if url.path == "/api/poll":
            query = parse_qs(url.query)
            key = (query.get("room", [""])[0], query.get("id", [""])[0])
            end = time.time() + 20
            with ready:
                while key in boxes and not boxes[key] and time.time() < end:
                    ready.wait(end - time.time())
                if key not in boxes:
                    return self.reply({"error": "no such room"}, 404)
                messages, boxes[key] = boxes[key], []
            return self.reply(messages)
        if url.path not in PUBLIC:
            return self.send_error(404)
        super().do_GET()

    def do_HEAD(self):
        self.send_error(405)

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= MAX_BODY:
                return self.reply({"error": "bad size"}, 413)
            data = json.loads(self.rfile.read(length))
            room = str(data["room"])
            with ready:
                if self.path == "/api/open":
                    client = str(data["id"])
                    if client != "host" and (room, "host") not in boxes:
                        return self.reply({"error": "no such room"}, 404)
                    boxes.setdefault((room, client), [])
                elif self.path == "/api/send":
                    key = (room, str(data["to"]))
                    if key not in boxes:
                        return self.reply({"error": "gone"}, 404)
                    boxes[key].append({"from": str(data["from"]), "msg": data["msg"]})
                    ready.notify_all()
                else:
                    return self.reply({"error": "unknown"}, 404)
        except (ValueError, KeyError, TypeError):
            return self.reply({"error": "bad request"}, 400)
        self.reply({"ok": True})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print("Gubby's Questionie is running. Open one of these (Radmin addresses start with 26.):")
    for address in addresses():
        print("  " + address)
    print("Keep this window open. Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
