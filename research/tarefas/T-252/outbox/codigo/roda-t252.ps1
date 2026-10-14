# T-252 roda-t252.ps1: lanca nulo_9.exe (a_p de v2 a 10^9 + replicas LEG/FIX/MT), registra carga antes e durante, e
# le TotalProcessorTime do processo ENQUANTO ele roda (OP-440; T-250 nao conseguia depois do fim).
# Uso: powershell -File roda-t252.ps1 <dir-scratch>
param([string]$d)
Set-Location $d
function Carga($rot) { $os = Get-CimInstance Win32_OperatingSystem; $cpu = Get-CimInstance Win32_Processor; "$rot LoadPercentage=$($cpu.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)" | Out-File carga_9.txt -Append -Encoding ascii }
Carga "antes"
$p = Start-Process -FilePath "$d\nulo_9.exe" -ArgumentList @("$d\cache9.bin","400","1000","400") -RedirectStandardOutput "out_nulo_9.txt" -RedirectStandardError "err_nulo_9.txt" -PassThru -WindowStyle Hidden
$t0 = Get-Date; $ultimo = 0; $k = 0
while (-not $p.HasExited) {
  Start-Sleep -Seconds 30
  try { $p.Refresh(); $ultimo = $p.TotalProcessorTime.TotalSeconds } catch {}
  $k++; if ($k % 20 -eq 0) { Carga "durante cpu_s=$([math]::Round($ultimo,1))" }
}
$p.WaitForExit()
Carga "depois"
"nulo_9 exit=$($p.ExitCode) parede_s=$([math]::Round(((Get-Date) - $t0).TotalSeconds,1)) cpu_s_ultima_leitura_em_execucao=$([math]::Round($ultimo,1))" | Out-File tempos_9.txt -Append -Encoding ascii
