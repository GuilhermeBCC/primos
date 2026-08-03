param(
    [int]$Instance = 0,
    [int]$MaxEpochs = 10000
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$exe = Join-Path $root 'codigo\v59_kangaroo_hybrid_beta.exe'
if(-not (Test-Path -LiteralPath $exe)) {
    throw "Binário ausente: $exe"
}

$stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
$runDir = Join-Path $root ("resultados\puzzle135_run_{0}_inst{1}" -f $stamp,$Instance)
$dpDir = Join-Path $runDir 'dp_pool'
New-Item -ItemType Directory -Force -Path $runDir,$dpDir | Out-Null

$gpu = (& nvidia-smi --query-gpu=name,compute_cap,memory.total,driver_version --format=csv,noheader | Select-Object -First 1).Trim()
$commandDescription = if($MaxEpochs -gt 0) {
    "v59_kangaroo_hybrid_beta.exe $Instance <dp_dir> --max-epochs $MaxEpochs"
} else {
    "v59_kangaroo_hybrid_beta.exe $Instance <dp_dir>"
}

$meta = @(
    '[EXECUCAO_PUZZLE135]'
    "data=$(Get-Date -Format o)"
    "gpu=$gpu"
    "instance=$Instance"
    'alvo=Bitcoin Puzzle 135'
    'intervalo=[2^134,2^135)'
    'algoritmo=V59 beta Kangaroo+GLV+BatchInv K=16'
    'nk=524288'
    'dp_bits=25'
    "dp_dir=$dpDir"
    "max_epochs=$MaxEpochs"
    "comando=$commandDescription"
    'aviso=DP local não implementa retomada completa após reinício; cada execução usa pasta nova'
)
$metaPath = Join-Path $runDir 'ambiente.txt'
$meta | Set-Content -Encoding UTF8 -Path $metaPath

$args = @("$Instance", $dpDir)
if($MaxEpochs -gt 0) { $args += @('--max-epochs', "$MaxEpochs") }
$logPath = Join-Path $runDir 'puzzle135_v59.log'

Write-Output '[VALIDACAO]'
Write-Output 'hipotese: V59 executa o domínio do Puzzle 135 com ground truth válido e throughput estável'
Write-Output 'arquivo_teorico: HIPOTESE_V59_BETA.md'
Write-Output 'arquivo_teste: validacoes/run_puzzle135_v59.ps1'
Write-Output "entrada: instance=$Instance max_epochs=$MaxEpochs gpu=$gpu"
Write-Output 'resultado_esperado: ground truth PASSOU, Q on curve YES e execução sem erro CUDA'
Write-Output "log=$logPath"

Push-Location $runDir
try {
    & $exe @args 2>&1 | Tee-Object -FilePath $logPath
    $exitCode = $LASTEXITCODE
} finally {
    Pop-Location
}

$victory = Join-Path $runDir 'VITORIA_V59_BETA.txt'
if(Test-Path -LiteralPath $victory) {
    Write-Output 'status: PASSOU'
    Write-Output "resultado_obtido: $(Get-Content -LiteralPath $victory -Raw)"
} elseif($MaxEpochs -gt 0 -and $exitCode -eq 0) {
    Write-Output 'status: INCONCLUSIVO'
    Write-Output 'resultado_obtido: orçamento de epochs concluído sem chave'
} else {
    Write-Output 'status: FALHOU_OU_INTERROMPIDO'
    Write-Output "resultado_obtido: exit_code=$exitCode sem arquivo de vitória"
}
Write-Output 'nivel_rigor: R1'
Write-Output "run_dir=$runDir"
Write-Output "exit_code=$exitCode"
exit $exitCode
