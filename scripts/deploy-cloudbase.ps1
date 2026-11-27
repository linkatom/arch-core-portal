[CmdletBinding()]
param(
  [string]$EnvironmentId = "earth-observation-demo-dc30d4676",
  [string]$TcbExe = "",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$portalRoot = Split-Path -Parent $PSScriptRoot
$distDir = Join-Path $portalRoot "dist"

function Resolve-TcbRunner {
  param([string]$ExplicitPath)
  if ($ExplicitPath -and (Test-Path -LiteralPath $ExplicitPath)) {
    return @{ Cmd = $ExplicitPath; Prefix = @() }
  }
  $globalCmd = Get-Command tcb -ErrorAction SilentlyContinue
  if ($globalCmd -and $globalCmd.Source) {
    return @{ Cmd = $globalCmd.Source; Prefix = @() }
  }
  $localBin = Join-Path $portalRoot "node_modules\.bin\tcb.cmd"
  if (Test-Path -LiteralPath $localBin) {
    return @{ Cmd = $localBin; Prefix = @() }
  }
  return @{ Cmd = "npx"; Prefix = @("tcb") }
}

Push-Location $portalRoot
try {
  if (-not $SkipBuild) {
    npm run build
    if ($LASTEXITCODE -ne 0) {
      throw "Portal build failed with exit code $LASTEXITCODE"
    }
  }

  $indexHtml = Join-Path $distDir "index.html"
  if (-not (Test-Path -LiteralPath $indexHtml)) {
    throw "Missing build artifact: $indexHtml"
  }

  $runner = Resolve-TcbRunner -ExplicitPath $TcbExe
  # Never pass --prune on root `/` because /earth-hypervolume/ and /office/ share the same hosting bucket.
  $argsList = @() + $runner.Prefix + @(
    "hosting",
    "deploy",
    $distDir,
    "-e",
    $EnvironmentId,
    "--safe",
    "--verify",
    "--concurrency",
    "12",
    "--retry-count",
    "5"
  )

  & $runner.Cmd @argsList
  if ($LASTEXITCODE -ne 0) {
    throw "CloudBase deploy failed with exit code $LASTEXITCODE"
  }
}
finally {
  Pop-Location
}
