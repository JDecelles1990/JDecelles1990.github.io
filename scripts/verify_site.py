#!/usr/bin/env python3
"""
Verification gate for JDecelles1990.github.io.
Checks:
  1. Required core files & .nojekyll presence.
  2. _legacy_takeout/ exclusion in .gitignore.
  3. External links in index.html use target="_blank" and rel="noopener noreferrer".
  4. Strict EN / FR-CA translation parity across js/data.js.
  5. Local assets/ size limit (<= 500 KB) and pending screenshot status.
"""

from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
MAX_ASSET_BYTES = 500 * 1024  # 500 KB

REQUIRED_FILES = [
    ".nojekyll",
    ".gitignore",
    "index.html",
    "css/styles.css",
    "js/data.js",
    "js/app.js",
]


class ExternalLinkChecker(HTMLParser):
    """Inspects all <a> tags in index.html for safe external link attributes."""

    def __init__(self) -> None:
        super().__init__()
        self.failures: list[str] = []
        self.external_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() != "a":
            return
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        href = attr_map.get("href", "").strip()
        if not href.startswith(("http://", "https://")):
            return

        self.external_count += 1
        target = attr_map.get("target", "").strip()
        rel_tokens = set(attr_map.get("rel", "").lower().split())

        if target != "_blank":
            self.failures.append(f'index.html link missing target="_blank": {href}')
        if not {"noopener", "noreferrer"}.issubset(rel_tokens):
            self.failures.append(
                f'index.html link missing rel="noopener noreferrer": {href}'
            )


def strip_js_comments(source: str) -> str:
    """Remove // and /* */ comments while leaving quoted strings (like https://) intact."""
    out: list[str] = []
    i = 0
    n = len(source)
    in_string = False
    quote_char = ""

    while i < n:
        ch = source[i]
        if in_string:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                i += 1
                out.append(source[i])
            elif ch == quote_char:
                in_string = False
            i += 1
            continue

        if ch in ('"', "'"):
            in_string = True
            quote_char = ch
            out.append(ch)
            i += 1
        elif ch == "/" and i + 1 < n and source[i + 1] == "/":
            i += 2
            while i < n and source[i] != "\n":
                i += 1
        elif ch == "/" and i + 1 < n and source[i + 1] == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                i += 1
            i += 2
        else:
            out.append(ch)
            i += 1

    return "".join(out)


def load_portfolio_data(data_js_path: Path) -> dict[str, Any]:
    """Parse window.PORTFOLIO_DATA = { ... }; from js/data.js into a Python dict."""
    raw = data_js_path.read_text(encoding="utf-8")
    cleaned = strip_js_comments(raw)

    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError("Could not locate PORTFOLIO_DATA object literal in js/data.js")

    body = cleaned[start : end + 1]

    # Quote unquoted JS object keys without touching string literals
    key_pattern = re.compile(r'("(?:\\.|[^"\\])*")|(\b[A-Za-z_$][A-Za-z0-9_$]*\b)(?=\s*:)')
    body = key_pattern.sub(
        lambda m: m.group(1) if m.group(1) else f'"{m.group(2)}"',
        body,
    )

    # Remove trailing commas outside string literals
    comma_pattern = re.compile(r'("(?:\\.|[^"\\])*")|,\s*([}\]])')
    body = comma_pattern.sub(
        lambda m: m.group(1) if m.group(1) else m.group(2),
        body,
    )

    return json.loads(body)


def flatten_keys(obj: dict[str, Any], prefix: str = "") -> set[str]:
    """Return dotted key paths for nested dictionaries."""
    keys: set[str] = set()
    for key, val in obj.items():
        dotted = f"{prefix}.{key}" if prefix else key
        if isinstance(val, dict):
            keys.update(flatten_keys(val, dotted))
        else:
            keys.add(dotted)
    return keys


def check_bilingual_field(
    obj: Any, label: str, errors: list[str]
) -> None:
    if not isinstance(obj, dict):
        errors.append(f"{label} must be an {{en, fr}} object")
        return
    for lang in ("en", "fr"):
        val = obj.get(lang)
        if not val or (isinstance(val, str) and not val.strip()):
            errors.append(f"{label} is missing non-empty '{lang}' value")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    print(f"Verifying site at: {ROOT}\n")

    # 1. Core files & .nojekyll
    for rel in REQUIRED_FILES:
        if not (ROOT / rel).is_file():
            errors.append(f"Missing required file: {rel}")

    # 2. .gitignore protects _legacy_takeout/
    gitignore_path = ROOT / ".gitignore"
    if gitignore_path.is_file():
        gi_lines = {
            line.strip()
            for line in gitignore_path.read_text(encoding="utf-8").splitlines()
            if line.strip() and not line.strip().startswith("#")
        }
        if "_legacy_takeout/" not in gi_lines and "_legacy_takeout" not in gi_lines:
            errors.append(".gitignore must exclude _legacy_takeout/")

    # 3. External links in index.html
    index_path = ROOT / "index.html"
    if index_path.is_file():
        parser = ExternalLinkChecker()
        parser.feed(index_path.read_text(encoding="utf-8"))
        errors.extend(parser.failures)
        print(f"[OK] Checked {parser.external_count} external link(s) in index.html")

    # 4. Parse js/data.js and verify EN / FR parity
    data_path = ROOT / "js/data.js"
    data: dict[str, Any] = {}
    if data_path.is_file():
        try:
            data = load_portfolio_data(data_path)
            print("[OK] Parsed js/data.js successfully")
        except Exception as exc:
            errors.append(f"Failed to parse js/data.js: {exc}")

    if data:
        i18n = data.get("i18n", {})
        en_keys = flatten_keys(i18n.get("en", {}))
        fr_keys = flatten_keys(i18n.get("fr", {}))

        missing_in_fr = sorted(en_keys - fr_keys)
        missing_in_en = sorted(fr_keys - en_keys)
        for key in missing_in_fr:
            errors.append(f"i18n key missing in FR: {key}")
        for key in missing_in_en:
            errors.append(f"i18n key missing in EN: {key}")
        if not missing_in_fr and not missing_in_en:
            print(f"[OK] i18n EN/FR key parity verified ({len(en_keys)} keys)")

        for idx, item in enumerate(data.get("heroLinks", [])):
            check_bilingual_field(item.get("label"), f"heroLinks[{idx}].label", errors)

        present_shots = 0
        pending_shots = 0
        for app in data.get("apps", []):
            app_id = app.get("id", "<unknown>")
            check_bilingual_field(app.get("summary"), f"apps[{app_id}].summary", errors)
            for img_idx, img in enumerate(app.get("images", [])):
                check_bilingual_field(
                    img.get("caption"),
                    f"apps[{app_id}].images[{img_idx}].caption",
                    errors,
                )
                src = str(img.get("src", "")).strip()
                if src.startswith(("./assets/", "assets/")):
                    rel_src = src[2:] if src.startswith("./") else src
                    img_file = ROOT / rel_src
                    if img_file.is_file():
                        present_shots += 1
                    else:
                        pending_shots += 1
                        warnings.append(f"Pending screenshot (fallback active): {rel_src}")

        for idx, block in enumerate(data.get("homelab", [])):
            check_bilingual_field(block.get("title"), f"homelab[{idx}].title", errors)
            check_bilingual_field(block.get("items"), f"homelab[{idx}].items", errors)

        for idx, group in enumerate(data.get("skillGroups", [])):
            check_bilingual_field(group.get("title"), f"skillGroups[{idx}].title", errors)

        print(
            f"[INFO] App screenshots: {present_shots} present, {pending_shots} pending (neon fallback active)"
        )

    # 5. Check physical asset sizes (<= 500 KB)
    assets_dir = ROOT / "assets"
    oversized = 0
    if assets_dir.is_dir():
        for file_path in assets_dir.rglob("*"):
            if not file_path.is_file():
                continue
            size = file_path.stat().st_size
            if size > MAX_ASSET_BYTES:
                oversized += 1
                kb = size / 1024
                rel = file_path.relative_to(ROOT).as_posix()
                errors.append(f"Asset exceeds 500 KB limit ({kb:.1f} KB): {rel}")
    if oversized == 0:
        print("[OK] All committed assets are within the 500 KB limit")

    # Report summary
    if warnings:
        print("\nWarnings:")
        for warn in warnings:
            print(f"  [WARN] {warn}")

    if errors:
        print("\nFailures:")
        for err in errors:
            print(f"  [FAIL] {err}")
        print(f"\nVerification FAILED ({len(errors)} error(s)).")
        return 1

    print("\nVerification PASSED (0 errors).")
    return 0


if __name__ == "__main__":
    sys.exit(main())