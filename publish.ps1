param(
    [string]$Message = "Update MOBILIS website"
)

Set-Location $PSScriptRoot

$changes = git status --porcelain
if (-not $changes) {
    Write-Host "No changes to publish. Live site: https://the-mobilis.github.io/"
    exit 0
}

git add -A
git commit -m $Message
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

git push origin main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Published! Live in ~30s at: https://the-mobilis.github.io/"
