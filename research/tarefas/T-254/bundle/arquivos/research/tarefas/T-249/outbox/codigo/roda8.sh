cd /tmp/t249
powershell -NoProfile -Command "(Get-CimInstance Win32_Processor | Measure-Object -Property LoadPercentage -Average).Average; (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory" > carga_8_antes.txt
s=8
for k in orig guarda corn guardacorn v2; do ./var_${k}_$s.exe > out_var_${k}_$s.txt 2>/dev/null & done
./nulo_$s.exe 40 > out_nulo_$s.txt &
./comp_$s.exe > out_comp_$s.txt &
wait
echo done > fim8.txt
