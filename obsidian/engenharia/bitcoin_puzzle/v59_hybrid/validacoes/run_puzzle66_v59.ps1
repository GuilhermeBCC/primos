param(
    [int]$Instance = 0,
    [int]$MaxEpochs = 0
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$exe = Join-Path $root 'codigo\v59_kangaroo_hybrid_beta.exe'
if(-not (Test-Path -LiteralPath $exe)) {
    throw "Binário ausente: $exe"
}

$stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
$runDir = Join-Path $root ("resultados\puzzle66_run_{0}_inst{1}" -f $stamp,$Instance)
$dpDir = Join-Path $runDir 'dp_pool'
New-Item -ItemType Directory -Force -Path $runDir,$dpDir | Out-Null

$gpu = (& nvidia-smi --query-gpu=name,compute_cap,memory.total,driver_version --format=csv,noheader | Select-Object -First 1).Trim()
$meta = @(
    '[EXECUCAO_PUZZLE66]'
    "data=$(Get-Date -Format o)"
    "gpu=$gpu"
    "instance=$Instance"
    'algoritmo=V59 beta Kangaroo+GLV+BatchInv K=16'
    "dp_dir=$dpDir"
    "max_epochs=$MaxEpochs"
)
$metaPath = Join-Path $runDir 'ambiente.txt'
$meta | Set-Content -Encoding UTF8 -Path $metaPath

$args = @("$Instance", $dpDir, '--puzzle66')
if($MaxEpochs -gt 0) { $args += @('--max-epochs', "$MaxEpochs") }
$logPath = Join-Path $runDir 'puzzle66_v59.log'

Push-Location $runDir
try {
    & $exe @args 2>&1 | Tee-Object -FilePath $logPath
    $exitCode = $LASTEXITCODE
} finally {
    Pop-Location
}

Write-Output "run_dir=$runDir"
Write-Output "log=$logPath"
Write-Output "exit_code=$exitCode"
exit $exitCode
