---
id: OP-894
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-229 proposta 2, confirmada por critico-T229-s1
criado_em: 2026-10-10
atualizado_em: 2026-10-11
---

# OP-894 — preprint 09 (Paley-Clique-Ramsey) l.146 e l.857 repetem omega(P_p) ~ 2 log2 p e omega = O(log p), que o projeto registra como falso por citacao (OP-106)

## Oportunidade

`artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` l.146 ("to be close to $2\log_2 p$, the value expected of a random graph of the") e l.857 ("\textbf{Conditional} (assuming $\omega(P_p) = O(\log p)$):") repetem enunciados que o projeto registra como falsos por citação (REGISTRY l.30 e l.130; `OP-105`/`OP-106`: `ω ≥ n(p)` + Graham–Ringrose). Falseável: se o `.tex` já carregar aviso, a oportunidade está errada — `grep -n -i -E "Graham|Ringrose|falso|false|retract"` sobre o arquivo (GNU grep, 2026-10-10) devolveu só l.142, l.974 e l.985, todas Chung–Graham–Wilson/Graham–Rothschild–Spencer, nenhuma Ringrose nem aviso.

## Por que vale

Preprint é a superfície que sai do repositório. Proposta 2 de `T-229`, confirmada por `critico-T229-s1`: nasce da leitura do bundle de T-229 (classificação A-08 de `RES-T-229`). Perder: preprint com enunciado que o registro já derrubou.

## Custo estimado

Baixo: duas linhas de texto e uma nota; a decisão de redação é do dono do preprint.

## Critério de morte

Morre se a leitura de l.140-150 e l.850-865 mostrar que o texto já condiciona/qualifica os dois enunciados de modo compatível com `OP-106` (o grep acima não vê qualificação em prosa sem as palavras buscadas).

## Busca de duplicata

`grep -l -E "preprint_paley_clique_ramsey|m2_ec_fast|cornacchia|Cornacchia" research/oportunidades/*.md` e `grep -l -E "2\\\\log_2 p|l\.146|l\.857"`: nenhuma OP trata as linhas 146/857 deste `.tex`. `OP-106`/`OP-178` trataram REGISTRY, lab e `PREPRINT_DRAFT.md` (segundo `RES-T-229` A-08; não reconferido aqui).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
