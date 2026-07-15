# Lab: Bitcoin Puzzle (ECDLP)

> **Objetivo**: Desenvolver e comparar motores paralelos (Kangaroo CUDA, BSGS, Index Calculus) para resolver o problema do logaritmo discreto em curvas elípticas (ECDLP) aplicado aos puzzles de recompensa em Bitcoin.
> **Status**: 🟡 Em andamento
> **Última atividade**: 29 Jun 2026 (binários V59 K16/K32 compilados em `v59_hybrid/codigo`)

## Resumo

O lab evoluiu por gerações de motores (V21 → V59), migrando de heurísticas espectrais/harmônicas para Kangaroo probabilístico com Batch Inversion e endomorfismo GLV, e também explorou BSGS determinístico. O Puzzle 66 foi resolvido (chave `0x2832ED74F2B5E35EE` recuperada e verificada via `k×G==Q`) e o Puzzle 45 é usado como bancada de validação rápida dos motores. O foco atual é o Puzzle 135, ainda em aberto, limitado por register spilling e distribuição/merge de distinguished points entre instâncias.

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `rank_algoritmos_puzzles.md` | Ranking histórico dos motores (V21 a V45) com performance e limitações |
| `puzzle135/` | Motor V58 (Kangaroo GLV) e catálogo técnico ECDLP — alvo ainda não resolvido |
| `puzzle66/` | Relatório técnico da quebra do Puzzle 66 (bug de overflow em `mmul`) e teoria ζ(2)→ζ(3) |
| `puzzle45/` | Benchmarks de validação cruzada de motores (V30, V45, V49, V51, V52) |
| `v59_hybrid/` | Motor mais recente: Kangaroo K16+GLV, ~55% mais rápido que V58; resolveu Puzzle 66 novamente |
| `comparativos/` | Comparações entre motores |

## Estado atual

Puzzle 66 resolvido duas vezes (V31 BSGS determinístico e V59 Kangaroo). V59 (R2, resultado experimental promissor, não ainda R3) aumenta o batch de inversão para K=16 com ganho de throughput pareado de ~55,7%, mas não resolve o problema estatístico de tempo até colisão. Puzzle 135 permanece em aberto — bloqueadores documentados: núcleo PTX 64-bit não portado, distribuição cross-instance incompleta, negation map pendente de revisão.
