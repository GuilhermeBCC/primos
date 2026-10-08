---
id: T-204
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-204
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: falha se, depois do conserto, o comando da raiz do repositorio contra a copia do bundle ainda sair com CORPUS_VAZIO sem nomear a raiz usada, ou se um corpus realmente vazio deixar de sair com codigo diferente de zero.
criado_em: 2026-09-25T01:45:49.429Z
atualizado_em: 2026-10-08T21:49:51.018Z
---

# T-204 — busca-literal.js: CORPUS_VAZIO nomeia a raiz contra a qual resolveu --em e --arquivo (OP-770)

## Objetivo

Depois do conserto, o comando de OP-770 rodado da raiz do repositorio contra a copia de busca-literal.js congelada no bundle de T-188 sai com uma mensagem que nomeia a raiz usada para resolver --arquivo/--em, ou resolve contra o cwd e acha o arquivo.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-770-*.md (reproduzida por agente-2 em 2026-09-24). Entradas: research/ferramentas/busca-literal.js (o `throw erro("CORPUS_VAZIO", ...)`, linha 508 por grep em 2026-09-24, que imprime so os caminhos pedidos), research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js como caso. Saidas: copia corrigida e teste na outbox, com o comando da OP antes e depois. Declare qual das duas saidas escolheu (nomear a raiz, ou resolver contra o cwd) e o efeito sobre copias ja congeladas em bundles, que nao mudam. NAO fazer: nao transformar CORPUS_VAZIO em sucesso silencioso (a recusa evita zero falso e deve continuar recusando); nao editar copias em bundle. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
