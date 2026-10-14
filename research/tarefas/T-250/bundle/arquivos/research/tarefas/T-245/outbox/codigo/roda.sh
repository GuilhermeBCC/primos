#!/bin/bash
# T-245 roda.sh: $1 = escala (7|8); tempos pelo builtin time (real/user/sys) em time_<prog>_<s>.txt
cd /tmp/t245
s=$1
for n in fast_orig fast_v2 logd_orig logd_v2; do ( { time ./${n}_$s.exe > out_${n}_$s.txt; } 2> time_${n}_$s.txt ) & done
( { time ./nulo_$s.exe 40 > out_nulo_$s.txt; } 2> time_nulo_$s.txt ) &
wait
