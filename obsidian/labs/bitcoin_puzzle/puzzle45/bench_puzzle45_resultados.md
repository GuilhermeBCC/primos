# Benchmark Puzzle 45 - Motores Aptos

Data: 07/05/2026  0:40:38,52
Alvo: Bitcoin Puzzle 45, chave esperada 0x1018215c588f

| Motor | Status | Tempo | Evidencia |
|---|---|---|---|
| V30 Kangaroo | OK | ver log | Recuperou 0x000001018215c588f |
| V49 BSGS fixed | OK | ver log | Match: PERFEITO |
| V45 Kangaroo Tensor | OK | ver log | Recuperou 0x1018215c588f |
| V51 Index Calculus | OK AUX | ver log | Nativo supersingular 32-bit: Match RECUPERADA |
| V52 Index Calculus Semaev | TESTADO | ver log | Avalia S3 C-Native. Coleta Vazia esperada |
| V44 Kangaroo Jacobian | BLOQUEADO | - | Mede throughput, mas nao reconstrói/verifica chave |

Nota: V51 esta recuperada em seu dominio nativo. Nao e motor secp256k1 Puzzle 45.

Logs:
- bench_v30_puzzle45.log
- bench_v49_puzzle45.log
- bench_v45_puzzle45.log
- bench_v51_native32.log
- bench_v52_semaev.log
