---
id: T-295
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-295
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-P007-LEI-PARABOLICA-R3
classe: pesquisa
prioridade: 3
criterio_de_morte: abandona se algum termo da enumeração cair fora das duas faixas (então a classificação por leitura está errada e a cadeia perde um passo), ou se a enumeração não reproduzir a identidade de `vaughan-identidade.js` com erro máximo `≤ 1e-12`.
criado_em: 2026-11-24T01:03:25.312Z
atualizado_em: 2026-11-24T01:21:05.674Z
---

# T-295 — Conferir por enumeração a classificação em tipos I e II da decomposição de Vaughan usada em RES-T-292 §4.1

## Objetivo

enumerar, para `D` até um teto fixo, os termos `A₁`, `A₂`, `A₃` da identidade de Vaughan com `U = V = D^(1/3)` e conferir que cada par `(m, n)` cai nas faixas de tipo I (`m ≤ D^(1/3)`) ou tipo II (`m, n` em `[D^(1/3)/2, 2D^(2/3)]`) como `RES-T-292` §4.1 afirma.

## Instrucoes

Proposta pelo executor de T-294, confirmada por critico-t294. Motivo declarado: é o último passo da cadeia de `H1*` que `RES-T-292` §4.6 marca como "leitura minha, sem comando" e que `RES-T-293` e `RES-T-294` não tocam; `T-294` fechou a leitura de Vaaler e de van der Corput, e este é o passo que resta sem comando. CRITERIO DE MORTE: abandona se algum termo da enumeração cair fora das duas faixas (então a classificação por leitura está errada e a cadeia perde um passo), ou se a enumeração não reproduzir a identidade de `vaughan-identidade.js` com erro máximo `≤ 1e-12`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
