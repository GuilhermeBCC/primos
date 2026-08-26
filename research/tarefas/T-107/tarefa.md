---
id: T-107
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-107
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: comparar a estatistica candidata com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta robustez e a tarefa falhou.
criado_em: 2026-08-25T02:11:12.134Z
atualizado_em: 2026-08-26T18:16:25.729Z
---

# T-107 — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

## Objetivo

a estatistica `A(W) = max/min` que T-106 pre-registrou e dominada por um unico minimo proximo de zero e por isso nao ordena os `W`; derivar e pre-registrar uma alternativa cuja ordenacao nao mude quando um instante da janela tem espera quase nula.

## Instrucoes

Proposta pelo executor de T-106, confirmada por agente-1. Motivo declarado: medido em RES-T-106 secao 7.2, com `replay.js` sobre a grade secundaria de 21 instantes: `A(1d)`, `A(2d)` e `A(3d)` valem **495x os tres**, porque as tres series compartilham o mesmo minimo (0,1h em 24/ago 18:00Z) e o mesmo maximo (49,5h em 25/ago 00:00Z). Tres janelas diferentes com amplitude identica ao decimo nao e medida de janela. O que se perde ao nao fazer: a proxima calibracao de `W` reusa uma regua que ja se sabe cega, e o defeito e do criterio que o executor pre-registra, entao ele reaparece a cada repeticao. CRITERIO DE MORTE: comparar a estatistica candidata com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta robustez e a tarefa falhou. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
