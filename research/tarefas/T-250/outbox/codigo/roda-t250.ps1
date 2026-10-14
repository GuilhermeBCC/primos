# T-250 roda-t250.ps1: lanca logd_orig, logd_v2 e nulo_9 (40 seeds) a 10^9 em paralelo, mede parede e CPU somada por processo (OP-440).
# Uso: powershell -File roda-t250.ps1 <dir-scratch>
param([string]$d)
Set-Location $d
$os = Get-CimInstance Win32_OperatingSystem
$cpu = Get-CimInstance Win32_Processor
"antes: LoadPercentage=$($cpu.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)" | Out-File carga_9_antes.txt -Encoding ascii
$jobs = @(
  @{n='logd_orig'; exe='logd_orig.exe'; a=@()},
  @{n='logd_v2';   exe='logd_v2.exe';   a=@()},
  @{n='nulo_9';    exe='nulo_9.exe';    a=@('40')}
)
$ps = @{}
foreach ($j in $jobs) {
  $args2 = $j.a
  if ($args2.Count -gt 0) { $p = Start-Process -FilePath "$d\$($j.exe)" -ArgumentList $args2 -RedirectStandardOutput "out_$($j.n).txt" -RedirectStandardError "err_$($j.n).txt" -PassThru -WindowStyle Hidden }
  else { $p = Start-Process -FilePath "$d\$($j.exe)" -RedirectStandardOutput "out_$($j.n).txt" -RedirectStandardError "err_$($j.n).txt" -PassThru -WindowStyle Hidden }
  $ps[$j.n] = $p
}
$t0 = Get-Date
foreach ($j in $jobs) { $ps[$j.n].WaitForExit() }
foreach ($j in $jobs) {
  $p = $ps[$j.n]
  "$($j.n) exit=$($p.ExitCode) parede_s=$([math]::Round(($p.ExitTime - $p.StartTime).TotalSeconds,1)) cpu_s=$([math]::Round($p.TotalProcessorTime.TotalSeconds,1))" | Out-File tempos_9.txt -Append -Encoding ascii
}
