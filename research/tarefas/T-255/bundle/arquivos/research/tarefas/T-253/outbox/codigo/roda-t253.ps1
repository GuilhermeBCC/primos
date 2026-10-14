# research-meta
# id: research.tarefas.t-253.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# T-253 roda-t253.ps1: adaptacao de roda-t252.ps1. Lanca nulo_<k>.exe <cache> 40 10000 1000 (LEG 40, FIX 10000, MT 1000)
# e registra carga antes/durante/depois e TotalProcessorTime lido ENQUANTO roda (OP-440).
# Uso: powershell -File roda-t253.ps1 <dir-scratch> <k>   (k = 6, 7 ou 8; escala X = 10^k)
param([string]$d, [int]$k)
Set-Location $d
function Carga($rot) { $os = Get-CimInstance Win32_OperatingSystem; $cpu = Get-CimInstance Win32_Processor; "$rot LoadPercentage=$($cpu.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)" | Out-File "carga_$k.txt" -Append -Encoding ascii }
Carga "antes"
$p = Start-Process -FilePath "$d\nulo_$k.exe" -ArgumentList @("$d\cache$k.bin","40","10000","1000") -RedirectStandardOutput "out_nulo_$k.txt" -RedirectStandardError "err_nulo_$k.txt" -PassThru -WindowStyle Hidden
$t0 = Get-Date; $ultimo = 0; $n = 0
while (-not $p.HasExited) {
  Start-Sleep -Seconds 10
  try { $p.Refresh(); $ultimo = $p.TotalProcessorTime.TotalSeconds } catch {}
  $n++; if ($n % 6 -eq 0) { Carga "durante cpu_s=$([math]::Round($ultimo,1))" }
}
$p.WaitForExit()
Carga "depois"
"nulo_$k exit=$($p.ExitCode) parede_s=$([math]::Round(((Get-Date) - $t0).TotalSeconds,1)) cpu_s_ultima_leitura_em_execucao=$([math]::Round($ultimo,1))" | Out-File "tempos_$k.txt" -Append -Encoding ascii
