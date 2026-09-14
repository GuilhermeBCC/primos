---
id: T-147
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-147
estado_operacional: resultado_entregue
papel: diretor
classe: plataforma
prioridade: 0
criterio_de_morte: Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas, a tarefa derivada falhou.  Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes, e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script.
criado_em: 2026-09-04T17:48:56.991Z
atualizado_em: 2026-09-14T23:05:21.759Z
---

# T-147 — degrau 13 sem freio serve T-080 por 35 rodadas e os degraus de lab nunca sao alcancados; mais contador compartilhado…

## Objetivo

A escada de `despertar.js` nao alcanca os degraus de lab porque o degrau 13 (tarefa `bloqueada` com causa viva) nao tem freio: ele serve `bloqueadas[0]` indefinidamente, sem lease, sem transicao e sem escalada. Simuladas 82 rodadas sobre copia da fila real, depois de os 13 pareceres fecharem e as 4 tarefas de causa caida serem reabertas, `T-080` e servida **35 rodadas seguidas**. Provado por remoc

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md (OP-581). Por que vale: Os 8 labs orfaos estao a **12 decisoes de diretor** de distancia, nao a 13 pareceres — e Custo estimado pela oportunidade: Uma rodada de executor. Oito pontos, dos quais cinco sao codigo em NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas, a tarefa derivada falhou.  Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes, e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
