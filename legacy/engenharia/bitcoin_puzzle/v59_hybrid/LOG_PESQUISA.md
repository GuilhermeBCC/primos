# LOG_PESQUISA — V59 Hybrid Kangaroo

## 2026-06-29 — Batch K16 derivado da experiência CUDACyclone

**Frente:** F-07 ECDLP / Bitcoin Puzzle

**Nível de rigor:** R2

**Hipótese:** aumentar o batch de inversão e medir GLV separadamente elevaria o throughput do Kangaroo V58 sem mudar `O(sqrt(R))`.

**Implementação/Teste:** V59 beta separada; batches 8/16/32; GLV on/off; CUDA Events; 20 seeds; confirmação longa; ground truth puzzles 45/66; smoke e execução real do Puzzle 66.

**Arquivos:** `HIPOTESE_V59_BETA.md`, `codigo/v59_kangaroo_hybrid_beta.cu`, `validacoes/benchmark_v59.ps1`, `validacoes/run_puzzle66_v59.ps1`, `resultados/benchmark_v59_raw.csv`, `resultados/benchmark_v59_summary.csv`, `resultados/benchmark_v59_long.txt`, `resultados/ground_truth_puzzle45.txt`, `resultados/puzzle66_full_run_summary.txt`, `RELATORIO_V59_BETA.md`.

**Resultado:** K16+GLV = `104,731 ± 3,032 Mj/s` contra K8+GLV = `67,252 ± 1,688 Mj/s`; speedup `1,557×`. Confirmação longa `1,5569×`. Carga real do Puzzle 66 sustentou ~124,3 Mj/s até 33,56B saltos.

**Status:** 🔁 Promissor

**Motivo:** ganho de throughput reproduzido, mas sem colisão do Puzzle 66 na execução limitada e sem segunda GPU.

**Deve repetir?** Sim, com seeds distintas e orçamento de restart pré-definido.

**Próximo passo:** corrigir DP cross-instance; comparar K8/K16 com NK completo via CUDA Events; investigar filtro GLV tardio.

**Transferência possível:** batch inversion K16 e auto-tuning podem ser aplicados a outros motores EC CUDA do laboratório.

## 2026-07-01 — Execução completa do Puzzle 66 com V59

**Frente:** F-07 ECDLP / Bitcoin Puzzle

**Nível de rigor:** R2

**Hipótese:** a V59 K16+GLV preserva a corretude da V58 e resolve o Puzzle 66 com maior throughput.

**Implementação/Teste:** execução completa `instance=1`, RTX 3050 6 GB, `NK=524288`, `DP_BITS=16`, até colisão válida.

**Arquivos:** `resultados/puzzle66_run_20260629_230126_inst1/puzzle66_v59.log`, `resultados/puzzle66_run_20260629_230126_inst1/VITORIA_V59_BETA.txt`, `resultados/puzzle66_v59_final.txt`.

**Resultado:** chave `0x2832ED74F2B5E35EE`; `k×G==Q: VERIFIED`; 409,48 bilhões de saltos; 3.120 segundos; 131,2 Mj/s.

**Status:** ✅ Funcionou

**Motivo:** chave conhecida recuperada e verificada independentemente pelo produto escalar.

**Deve repetir?** Sim, apenas para estudar a distribuição de convergência; não é necessário para demonstrar corretude desta execução.

**Próximo passo:** atacar a cauda de convergência, pois a realização consumiu aproximadamente 28,6× a heurística simples de 14,3B saltos.

**Transferência possível:** K16 deve ser testado nos demais motores Kangaroo CUDA do laboratório.

## 2026-07-01 — Runner experimental para Puzzle 135

**Frente:** F-07 ECDLP / Bitcoin Puzzle

**Nível de rigor:** R1

**Hipótese:** a V59 pode executar de forma estável o domínio `[2^134,2^135)` e produzir métricas reproduzíveis, embora a solução completa seja computacionalmente inviável em uma GPU.

**Implementação/Teste:** criado runner com ground truth, metadados, log isolado e limite de epochs configurável.

**Arquivos:** `validacoes/run_puzzle135_v59.ps1`.

**Resultado:** script preparado; execução ainda não realizada nesta entrada.

**Status:** ⚠️ Inconclusivo

**Motivo:** infraestrutura pronta, sem evidência de solução ou estabilidade específica do Puzzle 135 ainda.

**Deve repetir?** Executar como teste de estabilidade/throughput, não como expectativa realista de solução.

**Próximo passo:** smoke test com 10 epochs e depois uma janela de 10.000 epochs.

**Transferência possível:** mesmo runner pode validar outros puzzles alterando alvo e intervalo no motor.
