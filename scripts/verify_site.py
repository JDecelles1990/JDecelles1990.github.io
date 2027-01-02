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
    "resume.html",
    "css/styles.css",
    "js/data.js",
    "js/app.js",
]

PRIVACY_SCAN_FILES = [
    "index.html",
    "resume.html",
    "js/data.js",
    "js/app.js",
]

FORBIDDEN_PRIVACY_PATTERNS = [
    (r"933[\s\-\.]?3122", "personal mobile phone number"),
    (r"999[\s\-\.]?6345", "personal home phone number"),
    (r"(?i)\bbarbeau\b", "personal street address"),
    (r"(?i)\bj3y[\s\-]?2p2\b", "personal postal code"),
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

    # 3. External links in index.html & resume.html
    for html_rel in ("index.html", "resume.html"):
        html_path = ROOT / html_rel
        if html_path.is_file():
            parser = ExternalLinkChecker()
            parser.feed(html_path.read_text(encoding="utf-8"))
            errors.extend(
                [msg.replace("index.html", html_rel) for msg in parser.failures]
            )
            print(f"[OK] Checked {parser.external_count} external link(s) in {html_rel}")

    # 3b. Privacy boundary check (no phone numbers or street addresses)
    privacy_hits = 0
    for rel in PRIVACY_SCAN_FILES:
        file_path = ROOT / rel
        if not file_path.is_file():
            continue
        content = file_path.read_text(encoding="utf-8")
        for pat, desc in FORBIDDEN_PRIVACY_PATTERNS:
            if re.search(pat, content):
                privacy_hits += 1
                errors.append(f"Privacy violation in {rel}: detected {desc}")
    if privacy_hits == 0:
        print(f"[OK] Privacy scan passed ({len(PRIVACY_SCAN_FILES)} files, 0 phone/address leaks)")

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
            en_root = i18n.get("en", {})
            fr_root = i18n.get("fr", {})
            for key in sorted(en_keys):
                parts = key.split(".")
                en_val: Any = en_root
                fr_val: Any = fr_root
                for part in parts:
                    en_val = en_val.get(part) if isinstance(en_val, dict) else None
                    fr_val = fr_val.get(part) if isinstance(fr_val, dict) else None
                if not isinstance(en_val, str) or not en_val.strip():
                    errors.append(f"i18n EN value must be non-empty string: {key}")
                if not isinstance(fr_val, str) or not fr_val.strip():
                    errors.append(f"i18n FR value must be non-empty string: {key}")
            print(f"[OK] i18n EN/FR key parity verified ({len(en_keys)} keys)")

        for idx, item in enumerate(data.get("heroLinks", [])):
            check_bilingual_field(item.get("label"), f"heroLinks[{idx}].label", errors)

        focus_modes = data.get("focusModes", {})
        if not isinstance(focus_modes, dict) or not focus_modes:
            errors.append("focusModes must be a non-empty object")
        else:
            for mode_key, mode_cfg in focus_modes.items():
                check_bilingual_field(
                    mode_cfg.get("label"), f"focusModes[{mode_key}].label", errors
                )
                check_bilingual_field(
                    mode_cfg.get("banner"), f"focusModes[{mode_key}].banner", errors
                )
            print(f"[OK] focusModes EN/FR parity verified ({len(focus_modes)} modes)")

        present_shots = 0
        pending_shots = 0
        remote_shots = 0
        case_study_count = 0
        for app in data.get("apps", []):
            app_id = app.get("id", "<unknown>")
            check_bilingual_field(app.get("summary"), f"apps[{app_id}].summary", errors)
            case_study = app.get("caseStudy")
            if case_study is not None:
                case_study_count += 1
                if not isinstance(case_study, dict):
                    errors.append(f"apps[{app_id}].caseStudy must be an object")
                else:
                    check_bilingual_field(
                        case_study.get("roleTag"),
                        f"apps[{app_id}].caseStudy.roleTag",
                        errors,
                    )
                    check_bilingual_field(
                        case_study.get("problem"),
                        f"apps[{app_id}].caseStudy.problem",
                        errors,
                    )
                    for list_field in ("architecture", "safety"):
                        field_val = case_study.get(list_field)
                        check_bilingual_field(
                            field_val,
                            f"apps[{app_id}].caseStudy.{list_field}",
                            errors,
                        )
                        if isinstance(field_val, dict):
                            en_list = field_val.get("en")
                            fr_list = field_val.get("fr")
                            if isinstance(en_list, list) and isinstance(fr_list, list):
                                if len(en_list) != len(fr_list):
                                    errors.append(
                                        f"apps[{app_id}].caseStudy.{list_field} EN/FR list length mismatch ({len(en_list)} vs {len(fr_list)})"
                                    )
                                for lang, items in (("en", en_list), ("fr", fr_list)):
                                    for item_idx, text in enumerate(items):
                                        if not isinstance(text, str) or not text.strip():
                                            errors.append(
                                                f"apps[{app_id}].caseStudy.{list_field}.{lang}[{item_idx}] must be a non-empty string"
                                            )
                            else:
                                errors.append(
                                    f"apps[{app_id}].caseStudy.{list_field} EN/FR values must be lists"
                                )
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
                elif src.startswith("https://raw.githubusercontent.com/"):
                    remote_shots += 1

        if case_study_count:
            print(
                f"[OK] caseStudy EN/FR parity verified ({case_study_count} flagship app(s))"
            )

        homelab_topology = data.get("homelabTopology")
        if not isinstance(homelab_topology, list) or not homelab_topology:
            errors.append("homelabTopology must be a non-empty list")
        else:
            for topo_idx, node in enumerate(homelab_topology):
                node_id = node.get("id", str(topo_idx)) if isinstance(node, dict) else str(topo_idx)
                if not isinstance(node, dict):
                    errors.append(f"homelabTopology[{node_id}] must be an object")
                    continue
                for text_field in ("label", "layer", "summary"):
                    check_bilingual_field(
                        node.get(text_field),
                        f"homelabTopology[{node_id}].{text_field}",
                        errors,
                    )
                details_val = node.get("details")
                check_bilingual_field(
                    details_val,
                    f"homelabTopology[{node_id}].details",
                    errors,
                )
                if isinstance(details_val, dict):
                    en_list = details_val.get("en")
                    fr_list = details_val.get("fr")
                    if isinstance(en_list, list) and isinstance(fr_list, list):
                        if len(en_list) != len(fr_list):
                            errors.append(
                                f"homelabTopology[{node_id}].details EN/FR list length mismatch ({len(en_list)} vs {len(fr_list)})"
                            )
                        for lang, items in (("en", en_list), ("fr", fr_list)):
                            for item_idx, text in enumerate(items):
                                if not isinstance(text, str) or not text.strip():
                                    errors.append(
                                        f"homelabTopology[{node_id}].details.{lang}[{item_idx}] must be a non-empty string"
                                    )
                    else:
                        errors.append(
                            f"homelabTopology[{node_id}].details EN/FR values must be lists"
                        )
            print(
                f"[OK] homelabTopology EN/FR parity verified ({len(homelab_topology)} nodes)"
            )

        for idx, block in enumerate(data.get("homelab", [])):
            check_bilingual_field(block.get("title"), f"homelab[{idx}].title", errors)
            check_bilingual_field(block.get("items"), f"homelab[{idx}].items", errors)

        for idx, group in enumerate(data.get("skillGroups", [])):
            check_bilingual_field(group.get("title"), f"skillGroups[{idx}].title", errors)

        # Recruiter content parity checks (profile, whyHireMe, experience, certs, edu, checklist, coverLetter, mochiTips)
        profile = data.get("profile", {})
        if not isinstance(profile, dict):
            errors.append("profile must be an object")
        else:
            check_bilingual_field(profile.get("location"), "profile.location", errors)
            check_bilingual_field(profile.get("roleHeadline"), "profile.roleHeadline", errors)
            check_bilingual_field(profile.get("resumeSummary"), "profile.resumeSummary", errors)
            check_bilingual_field(profile.get("resumePdf"), "profile.resumePdf", errors)
            pdf_map = profile.get("resumePdf", {})
            if isinstance(pdf_map, dict):
                for lang in ("en", "fr"):
                    pdf_rel = str(pdf_map.get(lang, "")).lstrip("./")
                    if pdf_rel and not (ROOT / pdf_rel).is_file():
                        errors.append(f"Missing generated PDF resume ({lang}): {pdf_rel}")

        for idx, item in enumerate(data.get("whyHireMe", [])):
            check_bilingual_field(item.get("title"), f"whyHireMe[{idx}].title", errors)
            check_bilingual_field(item.get("text"), f"whyHireMe[{idx}].text", errors)

        for job in data.get("experience", []):
            jid = job.get("id", "<unknown>")
            for f in ("role", "period", "context", "bullets"):
                check_bilingual_field(job.get(f), f"experience[{jid}].{f}", errors)

        for idx, cert in enumerate(data.get("certifications", [])):
            check_bilingual_field(cert.get("name"), f"certifications[{idx}].name", errors)
            check_bilingual_field(cert.get("status"), f"certifications[{idx}].status", errors)

        for idx, edu in enumerate(data.get("education", [])):
            check_bilingual_field(edu.get("program"), f"education[{idx}].program", errors)
            check_bilingual_field(edu.get("school"), f"education[{idx}].school", errors)

        check_bilingual_field(data.get("homelabChecklist"), "homelabChecklist", errors)
        check_bilingual_field(data.get("mochiTips"), "mochiTips", errors)

        cl = data.get("coverLetter", {})
        if not isinstance(cl, dict):
            errors.append("coverLetter must be an object")
        else:
            for f in ("subject", "salutation", "paragraphs", "closing"):
                check_bilingual_field(cl.get(f), f"coverLetter.{f}", errors)

        print(
            f"[OK] Recruiter data parity verified ({len(data.get('experience', []))} roles, {len(data.get('certifications', []))} certs, {len(data.get('education', []))} edu)"
        )

        print(f"[INFO] Remote GitHub screenshots: {remote_shots}")
        print(
            f"[INFO] Local app screenshots: {present_shots} present, {pending_shots} pending (neon fallback active)"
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

    # 6. Optional js/github-meta.json validation (<= 100 KB, valid JSON with repos object)
    meta_path = ROOT / "js" / "github-meta.json"
    if meta_path.is_file():
        meta_size = meta_path.stat().st_size
        if meta_size > 100 * 1024:
            errors.append(
                f"js/github-meta.json exceeds 100 KB limit ({meta_size / 1024:.1f} KB)"
            )
        else:
            try:
                meta_obj = json.loads(meta_path.read_text(encoding="utf-8"))
                if not isinstance(meta_obj, dict) or not isinstance(
                    meta_obj.get("repos"), dict
                ):
                    errors.append(
                        "js/github-meta.json must contain a top-level 'repos' object"
                    )
                else:
                    print(
                        f"[OK] js/github-meta.json valid ({len(meta_obj['repos'])} repo(s), {meta_size / 1024:.1f} KB)"
                    )
            except Exception as exc:
                errors.append(f"Failed to parse js/github-meta.json: {exc}")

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