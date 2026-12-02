[CmdletBinding()]
param(
  [string]$EnvironmentId = "earth-observation-demo-dc30d4676",
  [string]$TargetPrefix = "joint-observation",
  [string]$SourceRoot = "",
  [string]$TcbExe = "",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$portalRoot = Split-Path -Parent $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($SourceRoot)) {
  $SourceRoot = if ($env:GEV_SOURCE_ROOT) {
    $env:GEV_SOURCE_ROOT
  } else {
    [IO.Path]::GetFullPath((Join-Path $portalRoot "..\..\report\visualize\development\gev-demo-workflow"))
  }
}
$normalizedPrefix = $TargetPrefix.Trim().Trim("/")
if ([string]::IsNullOrWhiteSpace($normalizedPrefix)) {
  throw "TargetPrefix cannot be empty: deploying to root / would risk overwriting the portal."
}
$basePath = "/$normalizedPrefix/"
$outDirRelative = "output/cloud-release/$normalizedPrefix"
$distTarget = Join-Path $SourceRoot ($outDirRelative -replace "/", "\")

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

if (-not $SkipBuild) {
  $buildScript = Join-Path $PSScriptRoot "build-joint-observation.mjs"
  & node $buildScript --source $SourceRoot --base $basePath --out-dir $outDirRelative
  if ($LASTEXITCODE -ne 0) {
    throw "Joint Observation cloud build failed with exit code $LASTEXITCODE"
  }
}

$indexPath = Join-Path $distTarget "index.html"
if (-not (Test-Path -LiteralPath $indexPath)) {
  throw "Missing build artifact: $indexPath"
}

$runner = Resolve-TcbRunner -ExplicitPath $TcbExe
# Deploy strictly to the /joint-observation/ subpath without --prune.
$argsList = @() + $runner.Prefix + @(
  "hosting",
  "deploy",
  $distTarget,
  $normalizedPrefix,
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
