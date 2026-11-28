"""Preview the photography site using the local photos folder."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
FORMATS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}


class GalleryHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path != "/photo-index.json":
            return super().do_GET()
        photos = []
        for photo in (ROOT / "photos").rglob("*"):
            path = photo.relative_to(ROOT)
            if any(part.startswith((".", "_", "#")) for part in path.parts):
                continue
            if photo.is_file() and photo.suffix.lower() in FORMATS:
                photos.append(path.as_posix())
        data = json.dumps(sorted(photos), ensure_ascii=False).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=4173)
    port = parser.parse_args().port
    handler = partial(GalleryHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as server:
        print(f"http://127.0.0.1:{port}", flush=True)
        server.serve_forever()
