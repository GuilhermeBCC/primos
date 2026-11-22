---
id: T-287
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-287
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/crivagem-kummer-altas-dimensoes
classe: pesquisa
prioridade: 5
criterio_de_morte: Morre se o revisor-critico mostrar que a nota de C-073 ou C-094 afirma mais do que RES-T-286, RC-T-286 e alfa-dois-pontos sustentam, ou se a definicao de densidade do script de C-094 nao for a do Corolario 1 e a diferenca mudar o expoente.
criado_em: 2026-11-22T23:13:39.790Z
atualizado_em: 2026-11-22T23:28:37.290Z
---

# T-287 — Notas datadas em C-073 e C-094: o expoente medido e pre-assintotico; o limite e D-1 (T-286)

## Objetivo

Produzir e entregar para aplicacao duas notas datadas, uma no dossie research/evidencias/brain/C-073/evidencia.md e outra no de C-094, com base em RES-T-286 e RC-T-286. C-073: o 1,44 e a inclinacao log-log de dois pontos d(40), d(120) de 25_densidade_nula_3d.py, reproduzida (1.4359) por experimentos/alfa-dois-pontos.js do lab; o mesmo estimador sobe ate cerca de 2 em N maior; O(N^-1.44) segue verdadeiro como cota; o expoente-limite e 2, condicional a Granville-Ramare 1996. C-094: o expoente-limite para D=2 e 1 pelo Corolario 1 de Granville-Ramare 1996 (nao pela Proposicao de T-286), com a ressalva da definicao de densidade usada pelo script legado dentro do texto da nota. Incorporar os achados maiores 1 e 2 de RC-T-286.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-22: 'Sim, aplicar'. Origem: OP-977. Modelo: T-233 (nota datada em C-081, aplicada pelo revisor-integrador). Entradas: research/tarefas/T-286 (outbox/resultado.md, sec. 6 e 5), research/revisoes/RC-T-286-*.md, research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md (secao 'De onde vem o 1,44'), experimentos/alfa-dois-pontos.js e .saida.txt, research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py, os dois dossies, e o script legado de C-094 se for achado (buscar pela evidencia de C-094 e por git). Registro historico nao se reescreve (AGENTS 2.4): nota datada, sem tocar enunciado, estado_epistemico, rigor nem legado_*. Texto pronto na outbox com o lugar exato de aplicacao, segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Referencia externa com marcador de profundidade (2.11). NAO escrever em fontes-legadas/.
