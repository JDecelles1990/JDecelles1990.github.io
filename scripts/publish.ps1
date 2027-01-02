[CmdletBinding()]
param(
    [string]$Message = "Update portfolio",
    [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Assert-NoLegacyTakeout {
    $staged = @(git diff --cached --name-only 2>$null)
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to inspect git staged files."
    }

    $tracked = @(git ls-files --cached 2>$null)
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to inspect git index."
    }

    $hits = @($staged + $tracked | Where-Object { $_ -and ($_ -match '(?i)(^|/)_legacy_takeout(/|$)') } | Sort-Object -Unique)
    if ($hits.Count -gt 0) {
        throw ("Aborting: _legacy_takeout/ detected in git index: " + ($hits -join ", "))
    }
}

$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
$expectedAssets = @("./css/styles.css", "./js/app.js", "./js/data.js")
$pattern = '((?:href|src)=")(\./(?:css/styles\.css|js/data\.js|js/app\.js))(?:\?v=[^"]*)?(")'

Push-Location $RepoRoot
try {
    $indexPath = Join-Path $RepoRoot "index.html"
    if (-not (Test-Path -LiteralPath $indexPath)) {
        throw "Missing index.html at $indexPath"
    }

    # 1. Stamp ?v=yyyyMMdd-HHmm onto the 3 local asset tags in index.html (and resume.html when present)
    $stamp = Get-Date -Format "yyyyMMdd-HHmm"
    $pagesToStamp = @("index.html")
    if (Test-Path -LiteralPath (Join-Path $RepoRoot "resume.html")) {
        $pagesToStamp += "resume.html"
    }

    $expectedSorted = @($expectedAssets | Sort-Object -Unique)
    $replacement = '${1}${2}?v=' + $stamp + '${3}'

    foreach ($pageName in $pagesToStamp) {
        $pagePath = Join-Path $RepoRoot $pageName
        $html = [System.IO.File]::ReadAllText($pagePath, $utf8NoBom)
        $foundMatches = [regex]::Matches($html, $pattern)

        if ($foundMatches.Count -ne 3) {
            throw "Expected exactly 3 local asset tags (styles.css, data.js, app.js) in $pageName, found $($foundMatches.Count)."
        }

        $matchedAssets = @($foundMatches | ForEach-Object { $_.Groups[2].Value } | Sort-Object -Unique)
        if (($matchedAssets -join "|") -ne ($expectedSorted -join "|")) {
            throw ("Matched asset tags in $pageName do not match expected set. Found: " + ($matchedAssets -join ", "))
        }

        $updatedHtml = [regex]::Replace($html, $pattern, $replacement)

        if ($DryRun) {
            Write-Output "[DRY-RUN] Previewing cache-bust stamp (?v=$stamp) on $pageName (file not modified):"
            foreach ($m in $foundMatches) {
                $oldTag = $m.Value
                $newTag = $m.Groups[1].Value + $m.Groups[2].Value + "?v=$stamp" + $m.Groups[3].Value
                Write-Output "  $oldTag -> $newTag"
            }
        }
        else {
            [System.IO.File]::WriteAllText($pagePath, $updatedHtml, $utf8NoBom)
            Write-Output "[OK] Stamped ?v=$stamp onto 3 asset tags in $pageName"
        }
    }

    # 2. Run verification gate
    Write-Output ""
    Write-Output "Running scripts/verify_site.py..."
    & python scripts/verify_site.py
    if ($LASTEXITCODE -ne 0) {
        throw "scripts/verify_site.py failed with exit code $LASTEXITCODE."
    }

    # 3. Confirm branch is main and _legacy_takeout/ is not in staging index
    $branch = ((& git branch --show-current) | Out-String).Trim()
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to determine current git branch."
    }
    if ($branch -ne "main") {
        throw "Aborting: current git branch is '$branch' (expected 'main')."
    }
    Assert-NoLegacyTakeout
    Write-Output ""
    Write-Output "[OK] Branch is 'main' and _legacy_takeout/ is absent from git index."

    # 4. DryRun preview or stage, commit, sync, and push
    if ($DryRun) {
        Write-Output ""
        Write-Output "Checking remote sync status (origin/main)..."
        & git fetch origin main --quiet 2>$null
        if ($LASTEXITCODE -eq 0) {
            $behindCount = ((& git rev-list --count HEAD..origin/main) | Out-String).Trim()
            if ($LASTEXITCODE -eq 0 -and [int]$behindCount -gt 0) {
                Write-Output "[WARN] origin/main is ahead by $behindCount commit(s) (e.g., daily metadata sync). publish.ps1 will rebase cleanly before pushing."
            }
            else {
                Write-Output "[OK] Local branch is up to date with origin/main."
            }
        }
        else {
            Write-Output "[WARN] Could not reach origin/main to check remote status (offline or no upstream)."
        }

        Write-Output ""
        Write-Output "git status --short:"
        $statusLines = @(& git status --short)
        if ($LASTEXITCODE -ne 0) {
            throw "git status failed with exit code $LASTEXITCODE."
        }
        if ($statusLines.Count -eq 0) {
            Write-Output "  (clean working tree)"
        }
        else {
            foreach ($line in $statusLines) {
                Write-Output "  $line"
            }
        }
        Write-Output ""
        Write-Output "[DRY-RUN] Complete. Skipped index.html write, git add, git commit, and git push."
        exit 0
    }

    & git add -A
    if ($LASTEXITCODE -ne 0) {
        throw "git add -A failed with exit code $LASTEXITCODE."
    }

    Assert-NoLegacyTakeout

    Write-Output ""
    Write-Output "git status --short:"
    $statusLines = @(& git status --short)
    if ($LASTEXITCODE -ne 0) {
        throw "git status failed with exit code $LASTEXITCODE."
    }
    foreach ($line in $statusLines) {
        Write-Output "  $line"
    }

    & git diff --cached --quiet
    if ($LASTEXITCODE -eq 0) {
        Write-Output "[INFO] No staged changes to commit."
        exit 0
    }
    if ($LASTEXITCODE -ne 1) {
        throw "git diff --cached --quiet failed with exit code $LASTEXITCODE."
    }

    & git commit -m $Message
    if ($LASTEXITCODE -ne 0) {
        throw "git commit failed with exit code $LASTEXITCODE."
    }

    # Sync with origin/main in case GitHub Actions pushed js/github-meta.json
    Write-Output ""
    Write-Output "Checking origin/main before push..."
    & git fetch origin main --quiet
    if ($LASTEXITCODE -ne 0) {
        throw "git fetch origin main failed with exit code $LASTEXITCODE."
    }
    $behindRaw = ((& git rev-list --count HEAD..origin/main) | Out-String).Trim()
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to compare HEAD against origin/main."
    }
    if ([int]$behindRaw -gt 0) {
        Write-Output "[INFO] origin/main is ahead by $behindRaw commit(s); rebasing before push..."
        & git rebase origin/main
        if ($LASTEXITCODE -ne 0) {
            & git rebase --abort 2>$null
            throw "git rebase origin/main failed (aborted cleanly). Resolve conflicts manually and retry."
        }
    }

    & git push origin main
    if ($LASTEXITCODE -ne 0) {
        throw "git push origin main failed with exit code $LASTEXITCODE."
    }

    Write-Output "[OK] Published to origin/main."
    exit 0
}
catch {
    Write-Error $_.Exception.Message
    exit 1
}
finally {
    Pop-Location
}
