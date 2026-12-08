---
id: OP-1066
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: T-322 propostas.md proposta 1, encaminhada por RC-T-322 (sub-crit-n); criada por sub-integ-o
papel_alvo: agente-cientifico
criado_em: 2026-12-07
atualizado_em: 2026-12-08
---

# OP-1066 — Vao de literatura: fonte primaria do teorema de erro retroativo da Cholesky (Higham 10.3/10.7, Higham 1990, Demmel LAWN 14, Rump e Jeannerod 2014) e Rump 2006 (verificacao de positividade) nao lidas; a duvida e se o enunciado vale sem A definida positiva a priori

## Oportunidade

Ler, na fonte primária, o teorema de erro retroativo da Cholesky (Higham, *Accuracy and Stability*, Teoremas 10.3 e 10.7; Higham 1990; Demmel LAWN 14; Rump e Jeannerod, SIMAX 2014; Rump 2006) e decidir se o enunciado vale sem `Â` definida positiva a priori.

## Por que vale

H1 do dossiê C-114 só é apoiada por nota de aula `[LIDO — resumo do WebFetch]`. Lida a fonte, H1 deixa de ser condição e C-114 pode perder uma hipótese. Sem isso o claim fica condicional a teorema não lido.

## Custo estimado

Rota humana (biblioteca ou SIAM) ou texto extraível; uma sessão de leitura dos Teoremas 10.3/10.7 e da prova (cap. 10).

## Critério de morte

A fonte lida enuncia o teorema só para SPD e a derivação usa a positividade a priori: então H1 não cobre `Â = tI − M` e a cota a priori de C-114 cai (a cota a posteriori cobre 39 nós). Fonte inacessível por rota humana também fecha a linha como vão não resolvido.

## Busca de duplicata

`grep -l -E Higham research/oportunidades/OP-106*.md` só reencontrou OP-1065 e esta; origem: propostas.md de T-322 (proposta 1) e RC-T-322 achado 5 (Rump 2006). Escopo: um grep, sem denominador de ausência.

## Decisão

**Aceita pelo planejador em 2026-12-08 por `sub-plan-p`.** Encaminhada para `T-324`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
