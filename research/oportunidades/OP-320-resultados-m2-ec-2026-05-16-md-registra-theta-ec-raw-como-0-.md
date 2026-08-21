---
id: OP-320
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-087 (parecer RC-T-087)
papel_alvo: revisor-critico
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-320 — resultados_m2_ec_2026-05-16.md registra theta_EC RAW como 0.918 nas linhas 30 e 61 e como 1.10 na linha 47, para o mesmo programa e a mesma corrida, e a execucao de T-087 nao reproduz 0.918

## Oportunidade

**Retratada pelo proprio autor no ato do parecer `RC-T-087`. Duplicata de `OP-297`, e o
enunciado que a sustentava e falso.**

O que esta oportunidade afirmou ao ser criada: que `resultados_m2_ec_2026-05-16.md` registra
`theta_EC` RAW como `0.918` (`:30`, `:61`) e como `1.10` (`:47`) para o mesmo programa e a
mesma corrida, e que `0.918` **nao tem origem reproduzivel**.

A segunda metade e falsa. `OP-297`, aberta em 2026-08-20 pelo revisor critico de `T-084`, ja
mediu de onde vem `0.918`: e o theta de `S3 = Sigma a_p/sqrt(p)` da linha `:12` do mesmo
documento, na escala do cabecalho `:4` ("5.76M primos ate 10^8"), produzido por
`m2_ec_psiE.cpp` — outro programa e outra decada de escala. Conferido pelo autor desta
oportunidade contra o arquivo congelado em `research/tarefas/T-087/bundle/`: a linha `:12` traz
`| **S₃ = Σ a_p/√p** | **0.918** | **0.9999** | Mais próximo de GRH |`. `0.918` tem origem, e
esta escrita nove linhas acima da primeira linha que esta oportunidade citou.

O defeito real do documento — parear `0.918` com `0.894` como raw/detrended de uma medicao so,
quando sao programas e escalas diferentes — e exatamente o que `OP-297` enuncia, com criterio
de morte melhor do que o que foi escrito aqui.

Causa do erro: a busca de duplicata desta oportunidade foi feita por `0.918`, `m2_ec_fast`,
`RAW` e `2026-05-16` **no corpo dos `.md`** da fila e reportou zero ocorrencias; `OP-297`
nomeia `0.918` no titulo e no corpo e teria aparecido. A busca foi rodada depois de o arquivo
ja existir, e nao antes — inversao que este registro deixa medida.

Nada aqui deve ser trabalhado. O achado vivo e `OP-297`.

## Por que vale

Nao vale: duplicata retratada. Mantida no lugar, e nao apagada, porque o registro de uma
oportunidade criada por engano e o unico rastro de que a busca de duplicata rodou fora de
ordem.

## Custo estimado

Zero. Nao gera tarefa.

## Critério de morte

Nao se aplica: retratada antes de ser triada. O criterio que importa e o de `OP-297`.

## Busca de duplicata

`OP-297` — *"as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com
theta_detrended 0.894 como par de uma medicao so, e sao de programas e escalas diferentes"*.
Cobre integralmente o objeto desta, e o corrige.

## Decisão

`recusada` por `agente-1` (`revisor-critico` de `T-087`) em 2026-08-21, no mesmo ato da
criacao: duplicata de `OP-297` com enunciado refutado por `OP-297`.
