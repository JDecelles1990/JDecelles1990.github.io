#!/usr/bin/env python3
"""
Generate sanitized bilingual PDF resumes from resume.html via headless Chrome/Edge.
Serves the repository root locally on an ephemeral port and writes:
  - assets/docs/Jonathan-Decelles-Resume-EN.pdf
  - assets/docs/Jonathan-Decelles-CV-FR.pdf
"""

from __future__ import annotations

import functools
import http.server
import socketserver
import subprocess
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "docs"
MAX_PDF_BYTES = 500 * 1024

BROWSER_CANDIDATES = [
    Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
    Path(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
]

TARGETS = [
    ("en", "Jonathan-Decelles-Resume-EN.pdf"),
    ("fr", "Jonathan-Decelles-CV-FR.pdf"),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A002
        pass


def find_browser() -> Path:
    for candidate in BROWSER_CANDIDATES:
        if candidate.is_file():
            return candidate
    raise FileNotFoundError("No Chromium browser (Chrome or Edge) found for PDF export.")


def main() -> int:
    browser = find_browser()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Using browser: {browser}")

    handler = functools.partial(QuietHandler, directory=str(ROOT))
    with socketserver.TCPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()

        try:
            for lang, filename in TARGETS:
                url = f"http://127.0.0.1:{port}/resume.html?lang={lang}&doc=resume"
                out_pdf = OUT_DIR / filename
                if out_pdf.exists():
                    out_pdf.unlink()

                cmd = [
                    str(browser),
                    "--headless=new",
                    "--disable-gpu",
                    "--no-sandbox",
                    "--no-pdf-header-footer",
                    "--virtual-time-budget=3500",
                    f"--print-to-pdf={out_pdf}",
                    url,
                ]
                proc = subprocess.run(cmd, capture_output=True, text=True, timeout=45)
                if proc.returncode != 0 or not out_pdf.is_file():
                    print(f"[FAIL] Could not generate {filename} (rc={proc.returncode})")
                    if proc.stderr:
                        print(proc.stderr.strip())
                    return 1

                size = out_pdf.stat().st_size
                kb = size / 1024
                if size == 0 or size > MAX_PDF_BYTES:
                    print(f"[FAIL] Invalid PDF size for {filename}: {kb:.1f} KB")
                    return 1

                print(f"[OK] Generated assets/docs/{filename} ({kb:.1f} KB)")
        finally:
            httpd.shutdown()

    return 0


if __name__ == "__main__":
    sys.exit(main())
