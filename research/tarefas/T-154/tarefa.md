---
id: T-154
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-154
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se, promovidos, o teste do runner nao reproduzir o veredito do criterio de morte 1 de T-151 (alvo no top 10) contra um indice regenerado do zero, ou se a suite existente quebrar.
criado_em: 2026-09-05T03:58:38.109Z
atualizado_em: 2026-09-15T14:44:43.156Z
---

# T-154 — promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` a ferramentas do fluxo, com teste no runner

## Objetivo

os tres arquivos vivem em `research/tarefas/T-151/outbox/codigo/` e ninguem do fluxo os alcanca; promove-los a `research/ferramentas/` com teste em `research/testes/` faz a busca de precedencia existir para o portao §0.2 do `agente-cientifico`, que e quem mais paga o preco de nao te-la.

## Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a irma direta de `T-152` (promover `busca-literal.js`, criada por agente-1 em 2026-09-04). `hibrido.js` importa `busca-literal.js` por caminho de outbox — enquanto as duas metades morarem em outbox de tarefa, o encaixe que os benchmarks elegeram nao esta disponivel para ninguem. CRITERIO DE MORTE: falha se, promovidos, o teste do runner nao reproduzir o veredito do criterio de morte 1 de T-151 (alvo no top 10) contra um indice regenerado do zero, ou se a suite existente quebrar. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
