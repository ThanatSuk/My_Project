param(
  [string]$ExcelPath = "..\\skill-installer-list.xlsx",
  [string]$CommitMessage = "Sync navigator data from skill-installer-list.xlsx",
  [switch]$NoCommit,
  [switch]$NoPush
)

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $PSCommandPath
$repoDir = Resolve-Path (Join-Path $scriptDir "..")
$jsPath = Join-Path $repoDir "navigator.js"
$pyPath = Join-Path $scriptDir "sync_skills_from_xlsx.py"
$xlsxResolved = Resolve-Path (Join-Path $repoDir $ExcelPath)

Write-Host "Syncing data from: $xlsxResolved"
python $pyPath --xlsx $xlsxResolved --js $jsPath
if ($LASTEXITCODE -ne 0) { throw "sync_skills_from_xlsx.py failed" }

git -C $repoDir add navigator.js
$status = git -C $repoDir status --short -- navigator.js
if (-not $status) {
  Write-Host "No changes in navigator.js"
  exit 0
}

if ($NoCommit) {
  Write-Host "Changes staged only (NoCommit)."
  exit 0
}

git -C $repoDir commit -m $CommitMessage
if ($LASTEXITCODE -ne 0) { throw "git commit failed" }

if ($NoPush) {
  Write-Host "Committed locally (NoPush)."
  exit 0
}

$branch = (git -C $repoDir branch --show-current).Trim()
if (-not $branch) { throw "Cannot detect current branch" }

git -C $repoDir push origin $branch
if ($LASTEXITCODE -ne 0) { throw "git push failed" }

Write-Host "Done. Pushed to origin/$branch"
