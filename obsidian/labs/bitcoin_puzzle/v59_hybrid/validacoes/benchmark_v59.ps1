param(
    [int]$Seeds = 20,
    [int]$Epochs = 100
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$code = Join-Path $root 'codigo'
$resultsDir = Join-Path $root 'resultados'
$pool = Join-Path $resultsDir 'dp_benchmark_tmp'
New-Item -ItemType Directory -Force -Path $resultsDir, $pool | Out-Null

$configs = @(
    [pscustomobject]@{ Name='V58_EQ_K8_GLV'; Batch=8; Glv=1 },
    [pscustomobject]@{ Name='V59_K8_NOGLV'; Batch=8; Glv=0 },
    [pscustomobject]@{ Name='V59_K16_GLV'; Batch=16; Glv=1 },
    [pscustomobject]@{ Name='V59_K16_NOGLV'; Batch=16; Glv=0 }
)

$rows = [System.Collections.Generic.List[object]]::new()
$gpu = (& nvidia-smi --query-gpu=name,compute_cap,memory.total,driver_version --format=csv,noheader | Select-Object -First 1).Trim()

for($seed=1; $seed -le $Seeds; $seed++) {
    # Rotação evita que uma configuração ocupe sempre a mesma posição térmica.
    $ordered = @()
    for($j=0; $j -lt $configs.Count; $j++) {
        $ordered += $configs[($j + $seed - 1) % $configs.Count]
    }

    foreach($cfg in $ordered) {
        $exe = Join-Path $code ("v59_k{0}.exe" -f $cfg.Batch)
        $args = @("$seed", $pool, '--benchmark', '--puzzle66', '--bench-epochs', "$Epochs")
        if($cfg.Glv -eq 0) { $args += '--no-glv' }
        $output = & $exe @args 2>&1
        if($LASTEXITCODE -ne 0) {
            throw "Falha em $($cfg.Name), seed=$seed`n$output"
        }
        $line = $output | Select-String '^\[BENCH\]' | Select-Object -Last 1
        if(-not $line) { throw "Saída BENCH ausente em $($cfg.Name), seed=$seed" }
        $text = $line.Line
        if($text -notmatch 'jumps=([0-9]+) ms=([0-9.]+) mjs=([0-9.]+)') {
            throw "Saída BENCH inválida: $text"
        }
        $rows.Add([pscustomobject]@{
            config = $cfg.Name
            seed = $seed
            batch = $cfg.Batch
            glv = $cfg.Glv
            epochs = $Epochs
            jumps = [double]$Matches[1]
            milliseconds = [double]::Parse($Matches[2], [Globalization.CultureInfo]::InvariantCulture)
            m_jumps_s = [double]::Parse($Matches[3], [Globalization.CultureInfo]::InvariantCulture)
        })
    }
}

$rawPath = Join-Path $resultsDir 'benchmark_v59_raw.csv'
$rows | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $rawPath

$summary = foreach($cfg in $configs) {
    $values = @($rows | Where-Object config -eq $cfg.Name | ForEach-Object m_jumps_s)
    $mean = ($values | Measure-Object -Average).Average
    $variance = (($values | ForEach-Object { ($_ - $mean) * ($_ - $mean) } | Measure-Object -Sum).Sum) / $values.Count
    [pscustomobject]@{
        config = $cfg.Name
        seeds = $values.Count
        mean_m_jumps_s = $mean
        stddev_m_jumps_s = [Math]::Sqrt($variance)
        min_m_jumps_s = ($values | Measure-Object -Minimum).Minimum
        max_m_jumps_s = ($values | Measure-Object -Maximum).Maximum
    }
}

$baseline = ($summary | Where-Object config -eq 'V58_EQ_K8_GLV').mean_m_jumps_s
$summary = $summary | ForEach-Object {
    $_ | Add-Member -NotePropertyName speedup_vs_baseline -NotePropertyValue ($_.mean_m_jumps_s / $baseline) -PassThru
}
$summaryPath = Join-Path $resultsDir 'benchmark_v59_summary.csv'
$summary | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $summaryPath

$best = $summary | Sort-Object mean_m_jumps_s -Descending | Select-Object -First 1
$status = if($best.speedup_vs_baseline -ge 1.25) { 'PASSOU' } elseif($best.speedup_vs_baseline -ge 1.10) { 'INCONCLUSIVO' } else { 'FALHOU' }

Write-Output '[VALIDACAO]'
Write-Output 'hipotese: batch maior e GLV opcional elevam throughput do Kangaroo sem mudar O(sqrt(R))'
Write-Output 'arquivo_teorico: HIPOTESE_V59_BETA.md'
Write-Output 'arquivo_teste: validacoes/benchmark_v59.ps1'
Write-Output "entrada: seeds=$Seeds epochs=$Epochs GPU=$gpu"
Write-Output 'resultado_esperado: ganho medio >= 25% sobre V58-equivalente K8+GLV'
$summary | Format-Table config,seeds,mean_m_jumps_s,stddev_m_jumps_s,min_m_jumps_s,max_m_jumps_s,speedup_vs_baseline -AutoSize
Write-Output ("resultado_obtido: melhor={0} media={1:N3} Mj/s speedup={2:N3}x" -f $best.config,$best.mean_m_jumps_s,$best.speedup_vs_baseline)
Write-Output "status: $status"
Write-Output 'nivel_rigor: R1'
Write-Output "observacoes: dados_brutos=$rawPath resumo=$summaryPath"
