---
id: OP-986
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-292
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# OP-986 — Nota viva forma-fechada-ruido-2026-11-23.md: a Atualizacao T-290 (linha 142) cortou a lista da Atualizacao T-288, cujos itens 3 e 4 ficaram nas linhas 145-148

## Oportunidade

Mover as linhas 142–144 de `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md` (Atualização T-290) para depois da linha 148 devolve à Atualização T-288 os itens 3 e 4 e recoloca cada nota inteira sob o próprio cabeçalho.

## Por que vale

Comando: `grep -nE "^[*][*]Atualiza|^[0-9][.] " research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md` mostra `128` (T-288), itens `1.` e `2.` em 131 e 133, `142` (T-290), itens `3.` e `4.` em 145 e 147. Quem lê a nota de T-290 encontra itens que não são dela. Verificado também que a cópia viva é idêntica à congelada do bundle (`cmp`: iguais). Perda ao não fazer: leitura errada da proveniência.

## Custo estimado

Uma edição e uma entrada de `.log.md`, quem integra.

## Critério de morte

Abandona se, ao reler o texto das linhas 142–148 inteiras, os itens 3 e 4 forem continuação intencional da nota de T-290 (a numeração `3.`, `4.` sem `1.`, `2.` nela sugere que não).

## Busca de duplicata

`grep -rlE "inserid[ao] no meio|no meio da lista" research/oportunidades` (GNU grep 3.0): zero; `grep -rlE "forma-fechada-ruido-2026-11-23" research/oportunidades` achou só `OP-974` e `OP-981`, que citam o arquivo mas não o defeito. Proposta equivalente já estava em `propostas.md` (C2) de T-292.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
