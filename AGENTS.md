# AGENTS.md — JDecelles1990.github.io

## Scope & Stack
- Writable root: `C:\Dev\JDecelles1990.github.io\`
- Stack: Static HTML5, CSS3, Vanilla JS (ES modules or plain scripts), zero npm/Node build step.
- Target host: GitHub Pages (`https://JDecelles1990.github.io`) served from `main` with `.nojekyll`.

## Filesystem & Safety Boundaries
- Treat all sibling folders under `C:\Dev\` (including `C:\Dev\JDecelles1990\`, `T-Notes`, `GuideIT_Master`, etc.) as strictly READ-ONLY. Never edit, move, or delete files outside `C:\Dev\JDecelles1990.github.io\`.
- Never commit `_legacy_takeout/`, local secrets, personal phone numbers, or street addresses.
- Keep committed images under 500 KB (prefer 1280x720 RGB PNG or WebP).

## Architecture & UI Rules
- Keep all copy, app metadata, and EN/FR-CA translations inside `js/data.js`.
- Every external link must use `target="_blank" rel="noopener noreferrer"`.
- Maintain strict EN / FR-CA parity across every UI label, nav item, card summary, and button.
- Do not fabricate metrics, certifications, or screenshot filenames that do not exist.

## Verification Gate (Run Before Reporting Done)
Run in PowerShell:
1. `python scripts/verify_site.py` (must exit 0: verifies EN/FR key parity, local `assets/` paths, and `.nojekyll` presence).
2. `git status --short` (confirm `_legacy_takeout/` is ignored and no stray files exist).
3. Whenever CSS or JS files change, publish with `.\scripts\publish.ps1` (or bump `?v=` on `styles.css`, `data.js`, and `app.js` in `index.html`).