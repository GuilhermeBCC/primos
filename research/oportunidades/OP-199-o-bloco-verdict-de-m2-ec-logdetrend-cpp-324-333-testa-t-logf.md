---
id: OP-199
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-049 (proposta 2 do executor agente-1, confirmada por agente-2)
criado_em: 2026-08-19
atualizado_em: 2026-12-10
---

# OP-199 — o bloco Verdict de m2_ec_logdetrend.cpp:324-333 testa t_logfit nas tres ramificacoes e nunca t_log, logo o 0.547 que virou veredicto do documento e o unico modo que o portao do produtor nao julga

## Oportunidade

O portao de sucesso de `m2_ec_logdetrend.cpp` julga `t_logfit` e nunca `t_log`, de modo que `theta_LOG = 0.547` — o numero que o documento-base eleva a veredicto — e o unico dos quatro modos que o criterio de sucesso do proprio produtor nao avalia.

## Por que vale

Medido no fonte congelado: as tres ramificacoes do bloco Verdict (`m2_ec_logdetrend.cpp:324-333`) testam `t_logfit`; a tabela M2 impressa e a do `logfit` (`linhas 299-309`); o diagnostico usa `a_opt = t_logfit - 0.5` (`linha 311`). O cabecalho chama **LOG** de `(correto pela teoria)` (`linha 8`) e o comentario da linha 296 chama **LOGFIT** de `the theoretically correct one` — o programa contradiz a si mesmo sobre qual modo e o correto. Consequencia medida: o gate `fabs(t_logfit-0.5)<0.08` teria disparado com `t_log=0.547` (distancia 0.047) e nao dispara com `t_logfit=0.628` (distancia 0.128); a saida real do programa cai no ramo PROGRESSO, que imprime `logfit reduziu theta de 1.200 -> 0.628`, enquanto o documento publicou `1.200 -> 0.547` (`linha 18`). Ninguem comparou os dois textos. O que se perde ao nao fazer: a manchete do documento-base nao e a saida do programa que ele cita como produtor.

## Custo estimado

Baixo em leitura (ja feita). Medio se exigir reexecucao: trocar `t_logfit` por `t_log` no bloco Verdict e recompilar e trivial, mas a corrida completa leva 2218 s.

## Critério de morte

Se o output bruto `m2_logdetrend_results.txt` (hoje fora do bundle por UTF-16LE, `OP-098`) mostrar que o programa imprimiu `1.200 -> 0.547`, entao a leitura do fonte esta errada e esta oportunidade morre. Se mostrar `1.200 -> 0.628`, a divergencia entre programa e documento e real.

## Busca de duplicata

Buscado por `LOGFIT`, `Verdict`, `t_log` e `teoricamente correto` nas quatro pecas de research congeladas no bundle de T-049, com zero acertos. Reconferido pelo revisor.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe. A cópia de `m2_ec_logdetrend.cpp` mais
recente (`research/tarefas/T-104/bundle/.../m2_ec_logdetrend.cpp`) ainda tem o bloco Verdict
(linhas 324-331) testando só `t_logfit`, nunca `t_log`, e o comentário da linha 296 ainda chama
LOGFIT de "the theoretically correct one" contra o cabeçalho que chama LOG de correto pela
teoria. O arquivo `m2_logdetrend_results.txt` citado no critério de morte não existe em lugar
nenhum do repositório hoje (busca por nome, zero resultado), então a divergência 0.547 × 0.628
não pôde ser resolvida por leitura de saída bruta existente — exigiria recompilar e rerodar.
Mesmo que eu rodasse, o alvo do conserto é `resultados_m2_ec_logdetrend_2026-05-17.md` (ainda
com "reduziu θ de 1.200 → 0.547" na linha 18, confirmado hoje) e o próprio `.cpp` fonte, ambos
sob `fontes-legadas/brain/.../primos_curva_eliptica/`, escrita reservada ao dono por
`PAPEIS.md` §7. Contexto: `C-013` (o claim que citava esses números) já está retratado por
`R-09`/`R-10` (`fontes-legadas/brain/REGISTRY.md` linhas 21-22, 101) — a retratação não
corrige o documento nem o fonte, só reduz a urgência. Estado: aceita — bloqueio real de
escrita, não falta de tempo.
