---
id: OP-320
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-087 (parecer RC-T-087)
papel_alvo: revisor-critico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-320 — resultados_m2_ec_2026-05-16.md registra theta_EC RAW como 0.918 nas linhas 30 e 61 e como 1.10 na linha 47, para o mesmo programa e a mesma corrida, e a execucao de T-087 nao reproduz 0.918

## Oportunidade

`resultados_m2_ec_2026-05-16.md` registra dois valores distintos de `theta_EC` RAW para o
mesmo programa e a mesma corrida — `0.918` (linhas 30 e 61) e `1.10` (linha 47) — e a
reexecucao do fonte congelado nao reproduz `0.918`.

## Por que vale

Medido pelo `revisor-critico` de `T-087` ao conferir a entrega. As tres linhas do documento
de 16/mai:

- `:30` — *"Observado: θ ≈ 0.918 (raw), 0.894 (detrended)"*;
- `:47` — `| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | **0.894** | Linear (μ·π) |`;
- `:61` — *"θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6"*.

O `0.894` e o mesmo nas tres, o que amarra as tres ao mesmo programa (`m2_ec_fast.cpp`) e a
mesma corrida de 10^9. O `theta` RAW, nao: `0.918` em duas, `1.10` na terceira.

A execucao de `T-087` a 10^9 a partir do fonte congelado imprime
`RAW: α=0.6000 → θ_EC=1.1000` (`outbox/tabelas/saida_m2_ec_fast.txt`), e a reconferencia a
10^6 pelo revisor imprime `1.1000` de novo. Nenhuma das duas produz `0.918`, e `0.918` nao
e ponto de nenhuma das duas grades usadas como resposta. O valor nao tem reproducao.

Ganho: `:61` esta na secao *"Estado: PARCIAL COM DIAGNOSTICO COMPLETO"* e usa o par
`θ_raw = 0.918, θ_linear = 0.894` para prever `θ_log ≈ 0.5-0.6` — uma previsao construida
sobre um numero que a reexecucao nao devolve. O que se perde ao nao registrar: o documento
continua sendo a fonte legivel do diagnostico da linha `m2_ec`, com dois numeros
incompativeis para a mesma quantidade e nada que diga qual vale.

Relacao com `OP-318`: sao defeitos distintos e nao redundantes. `OP-318` mede que `1.10` e
teto de grade e nao mede a serie; esta mede que o **mesmo documento** publica `0.918` para a
mesma quantidade, e que esse terceiro valor nao vem de lugar nenhum reproduzivel. Se
`OP-318` for resolvida marcando `1.10` como artefato, `0.918` continua sem origem.

## Custo estimado

Baixo. A reexecucao que decide ja existe congelada (`T-087/outbox/tabelas/`), e o teste a
10^6 roda em segundos. O que resta e decidir se `0.918` e erro de transcricao, corrida
anterior nao identificada, ou outro estimador — e isso e leitura de documento, nao execucao.

## Criterio de morte

Morre se for achada, no legado, uma corrida de `m2_ec_fast.cpp` (ou de um predecessor
nomeado no proprio documento de 16/mai) que devolva `theta_EC` RAW `= 0.918` ate a terceira
casa: entao `0.918` e medicao de outra corrida, o documento so nao a identifica, e o defeito
e de rotulo e nao de numero sem origem.

## Busca de duplicata

Buscado `0.918`, `m2_ec_fast`, `RAW` e `2026-05-16` na fila de oportunidades: nenhuma
ocorrencia. `OP-304` mede a ausencia de `0.894` no documento base de C-013 e `OP-318` a
saturacao da grade; nenhuma das duas nomeia `0.918`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
