#!/usr/bin/env python3
"""
Fetch public GitHub repository metadata for the apps listed in js/data.js
and write deterministic js/github-meta.json (UTF-8 without BOM).

Uses Python 3 standard library only. Never fabricates metrics and skips
missing/private repositories gracefully.
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
DATA_JS = ROOT / "js" / "data.js"
OUT_JSON = ROOT / "js" / "github-meta.json"

sys.path.insert(0, str(SCRIPT_DIR))
from verify_site import load_portfolio_data  # noqa: E402

REPO_URL_RE = re.compile(r"^https?://github\.com/([^/\s]+)/([^/\s#?]+?)(?:\.git)?/?$")


def github_get_json(url: str, token: str | None) -> tuple[int, dict[str, Any] | None]:
    """Perform a GET request against the GitHub REST API."""
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "JDecelles1990-portfolio-meta-sync",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, json.loads(raw)
    except urllib.error.HTTPError as exc:
        return exc.code, None
    except Exception as exc:
        print(f"[WARN] Network error for {url}: {exc}")
        return 0, None


def load_existing_meta(path: Path) -> dict[str, Any] | None:
    if not path.is_file():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else None
    except Exception:
        return None


def main() -> int:
    if not DATA_JS.is_file():
        print(f"[FAIL] Missing {DATA_JS}")
        return 1

    portfolio = load_portfolio_data(DATA_JS)
    apps = portfolio.get("apps", [])
    if not isinstance(apps, list):
        print("[FAIL] Invalid apps list in js/data.js")
        return 1

    token = os.environ.get("GITHUB_TOKEN", "").strip() or None
    auth_mode = "authenticated" if token else "unauthenticated"
    print(f"Fetching GitHub metadata for {len(apps)} app(s) ({auth_mode})...")

    repos: dict[str, dict[str, Any]] = {}
    skipped = 0

    for app in apps:
        app_id = str(app.get("id", "")).strip()
        repo_url = str(app.get("repo", "")).strip()
        match = REPO_URL_RE.match(repo_url)
        if not app_id or not match:
            print(f"  [SKIP] {app_id or '<unknown>'}: unrecognized repo URL ({repo_url})")
            skipped += 1
            continue

        owner, repo_name = match.group(1), match.group(2)
        full_name = f"{owner}/{repo_name}"

        status, repo_data = github_get_json(
            f"https://api.github.com/repos/{full_name}", token
        )
        if status != 200 or not isinstance(repo_data, dict):
            print(f"  [SKIP] {app_id} ({full_name}): HTTP {status}")
            skipped += 1
            continue

        latest_release: str | None = None
        if int(repo_data.get("size") or 0) > 0:
            rel_status, rel_data = github_get_json(
                f"https://api.github.com/repos/{full_name}/releases/latest", token
            )
            if rel_status == 200 and isinstance(rel_data, dict):
                tag = rel_data.get("tag_name")
                if isinstance(tag, str) and tag.strip():
                    latest_release = tag.strip()

        repos[app_id] = {
            "repo": str(repo_data.get("full_name") or full_name),
            "pushedAt": repo_data.get("pushed_at"),
            "latestRelease": latest_release,
            "language": repo_data.get("language"),
            "stars": int(repo_data.get("stargazers_count") or 0),
            "archived": bool(repo_data.get("archived", False)),
        }
        print(
            f"  [OK]   {app_id} ({full_name}): pushed={repo_data.get('pushed_at') or 'n/a'}, release={latest_release or 'none'}, stars={repos[app_id]['stars']}"
        )

    existing = load_existing_meta(OUT_JSON)
    if not repos and existing and isinstance(existing.get("repos"), dict) and existing["repos"]:
        print(
            "[WARN] Zero repositories returned; preserving existing js/github-meta.json to avoid clobbering data."
        )
        return 1

    # Preserve generatedAt when repository data is identical so daily runs stay clean
    if existing and existing.get("repos") == repos and isinstance(existing.get("generatedAt"), str):
        generated_at = existing["generatedAt"]
        status_note = "unchanged"
    else:
        generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        status_note = "updated"

    payload = {
        "generatedAt": generated_at,
        "repos": repos,
    }

    OUT_JSON.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(
        f"\n[OK] Wrote {OUT_JSON.relative_to(ROOT).as_posix()} ({len(repos)} populated, {skipped} skipped, {status_note})."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
