---
id: T-289
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-289
estado_operacional: contexto_pendente
papel: agente-cientifico
lab: LAB-P007-LEI-PARABOLICA-R3
classe: pesquisa
prioridade: 3
criterio_de_morte: abandona se, após duas tentativas de prova por pares `(p, q)` com `n` em janela `X < pq`, o termo cruzado `Σ_{p≠q} ln p ln q · Cov(G({n/p}), G({n/q}))` não for limitado por `o(X)`, e se a variância empírica em `X` de `1e8` a `1e14` não decrescer em escala log-log.
criado_em: 2026-11-23T19:46:14.550Z
atualizado_em: 2026-12-10T20:34:06.540Z
---

# T-289 — H1 em média quadrática (quase todo N), passo 1 de OP-981

## Objetivo

provar `(1/X) Σ_{X≤n<2X} |S_1(mn)/√(mn) − (k−1)/2|² → 0` para pesos inteiros fixos, e medir a variância empírica contra `X`.

## Instrucoes

Proposta pelo executor de T-288, confirmada por critico-t288. Motivo declarado: a Proposição B de `RES-T-288` fecha só o primeiro momento; a variância é o passo mais barato entre B e H1. CRITERIO DE MORTE: abandona se, após duas tentativas de prova por pares `(p, q)` com `n` em janela `X < pq`, o termo cruzado `Σ_{p≠q} ln p ln q · Cov(G({n/p}), G({n/q}))` não for limitado por `o(X)`, e se a variância empírica em `X` de `1e8` a `1e14` não decrescer em escala log-log. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
