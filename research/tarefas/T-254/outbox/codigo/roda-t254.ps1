# research-meta
# id: research.tarefas.t-254.roda
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-14
# atualizado_em: 2026-10-14
# T-254 roda-t254.ps1: adaptacao de roda-t253.ps1 (lido na etapa 0). Lanca <prog>_<k>.exe e registra carga
# antes/durante/depois e TotalProcessorTime lido ENQUANTO roda (OP-440).
# Uso: powershell -File roda-t254.ps1 <dir-scratch> <k> <prog> "<args separados por espaco>"   (prog = nulo ou comp; k = 7 ou 8)
# Versao 2: na versao 1 `[string[]]$a` ligou so o primeiro argumento posicional e o nulo rodou com os padroes (LEG 400, FIX 1000, MT 400); saidas descartadas, ver resultado.md.
param([string]$d, [int]$k, [string]$prog, [string]$a = "")
Set-Location $d
function Carga($rot) { $os = Get-CimInstance Win32_OperatingSystem; $cpu = Get-CimInstance Win32_Processor; "$rot LoadPercentage=$($cpu.LoadPercentage) FreePhysicalMemoryKB=$($os.FreePhysicalMemory) hora=$(Get-Date -Format o)" | Out-File "carga_${prog}_$k.txt" -Append -Encoding ascii }
Carga "antes"
$argl = @(); foreach ($x in ($a -split " " | Where-Object { $_ -ne "" })) { if ($x -eq "CACHE") { $argl += "$d\cache$k.bin" } else { $argl += $x } }
if ($argl.Count -gt 0) { $p = Start-Process -FilePath "$d\${prog}_$k.exe" -ArgumentList $argl -RedirectStandardOutput "out_${prog}_$k.txt" -RedirectStandardError "err_${prog}_$k.txt" -PassThru -WindowStyle Hidden }
else { $p = Start-Process -FilePath "$d\${prog}_$k.exe" -RedirectStandardOutput "out_${prog}_$k.txt" -RedirectStandardError "err_${prog}_$k.txt" -PassThru -WindowStyle Hidden }
$t0 = Get-Date; $ultimo = 0; $n = 0
while (-not $p.HasExited) {
  Start-Sleep -Seconds 10
  try { $p.Refresh(); $ultimo = $p.TotalProcessorTime.TotalSeconds } catch {}
  $n++; if ($n % 6 -eq 0) { Carga "durante cpu_s=$([math]::Round($ultimo,1))" }
}
$p.WaitForExit()
Carga "depois"
"${prog}_$k exit=$($p.ExitCode) parede_s=$([math]::Round(((Get-Date) - $t0).TotalSeconds,1)) cpu_s_ultima_leitura_em_execucao=$([math]::Round($ultimo,1))" | Out-File "tempos_${prog}_$k.txt" -Append -Encoding ascii
