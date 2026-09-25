---
id: OP-763
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: T-182 (proposta 2 do executor, confirmada por sub-agente-3-u, revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-09-23
atualizado_em: 2026-09-24
---

# OP-763 — T-182: np_cm_transition.cpp tem um segundo defeito alem da linha 82: compute_ap testa um unico ponto e devolve o primeiro candidato que o anula, errado em 5 primos split ate 1e7 mesmo com a linha 82 consertada (p = 181, 11833, 12721, 28807, 3381727)

## Oportunidade

`compute_ap` de `np_cm_transition.cpp` (commit `5138c47a`, sha256 `4b31ed53…`) filtra os seis candidatos de traço com **um** ponto e devolve o primeiro que o anula; com a linha 82 consertada (`T-182/outbox/codigo/np_cm_transition_fix82.cpp`) ele ainda erra `#E(F_p)` de `y² = x³ + 7` em exatamente 5 primos split até 10⁷: `p = 181, 11833, 12721, 28807, 3381727`.

## Por que vale

Medido pelo executor de `T-182` (`./exato.exe 10000000 200000`, fonte `research/tarefas/T-182/outbox/codigo/exato_e_kcrit.cpp`, saída `outbox/tabelas/saida_exato_e_kcrit.txt`, linhas `F!=X` 2–6 e linha `SPLIT` 8: `(F)!=(X): 5`) e por força bruta (`outbox/codigo/bruto_cinco_primos.cpp` → `outbox/tabelas/bruto_cinco_primos.txt`). Conferido por `sub-agente-3-u` com contagem de Legendre independente em Node nos quatro primeiros (`208, 11956, 12513, 29068`, iguais a `N_X`).

`OP-724` previu no próprio texto que, se a linha 82 corrigida não desse a contagem exata, *"há um segundo defeito"*: este é ele. Efeito medido nas tabelas é de uma contagem por classe em `k = 1` e nenhum em `k ≥ 2`, mas o conserto de `OP-724` aplicado sozinho deixa o programa errado, e qualquer outro programa do acervo que copie o `compute_ap` "V9 Eisenstein" herda os dois defeitos (`OP-723` nomeia `C-010` e `C-011` como irmãos). O que se perde ao não registrar: o conserto da linha 82 ser tratado como suficiente.

## Custo estimado

Baixo para `np_cm_transition.cpp`: filtrar por vários pontos (a variante X de `exato_e_kcrit.cpp` já faz, até 40 pontos). Cara é a varredura do acervo por cópias de `compute_ap` — não medida.

## Critério de morte

A tarefa derivada falha se uma versão de `compute_ap` com a linha 82 consertada e filtro por vários pontos ainda divergir da contagem exata em algum primo split até 10⁷, ou se a força bruta nos 5 primos acima der `#E` igual a `N_F` em algum deles.

## Busca de duplicata

`grep -rln "3381727|11833|28807" research --include=*.md` fora de `T-182`: só ocorrências incidentais em `T-078`, `T-091`, `T-092`, `T-175` (bundles e `RC-T-091`), nenhuma sobre `compute_ap`. `OP-724` conta os 5 candidatos errados do **original**, não do consertado, e deixa o segundo defeito como condicional. `OP-152` e `OP-288` tratam de `compute_ap` de outros programas (`m2_ec_psie.cpp`, `m2_ec_detrended.cpp`), outra família (sentinela 0).

## Decisão

**Recusada pelo planejador em 2026-09-24 por `planejador-g1`**. O dono pode reverter.

**Motivo: o contrato já está decidido pela evidência que a própria OP cita (pergunta 1 do papel).** O critério de morte pede uma versão de `compute_ap` com a linha 82 consertada **e** filtro por vários pontos que não divirja da contagem exata até 10⁷. É a variante X de `research/tarefas/T-182/outbox/codigo/exato_e_kcrit.cpp` (até 40 pontos), que a OP mesma usa como referência de `#E(F_p)` e diz ter sido conferida por `sub-agente-3-u` com contagem de Legendre independente; `T-182` `outbox/resultado.md` §4.3 registra a linha `(F)!=(X): 5` (`grep -n "(F)!=(X)" research/tarefas/T-182/outbox/resultado.md`). Executar esta tarefa confirmaria o que a outbox já mostra.

O que **não** está medido é o que a seção *Custo estimado* chama de caro: **quais outros programas do acervo copiam o `compute_ap` "V9 Eisenstein"** e herdam os dois defeitos. Isso é outra pergunta e precisa de critério de morte próprio — registrar como oportunidade nova, com o comando de varredura e o denominador. `OP-723` (`aceita`) segue como o lugar do efeito sobre `C-010`/`C-011`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
