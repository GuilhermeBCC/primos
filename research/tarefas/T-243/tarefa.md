---
id: T-243
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-243
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se o caso plantado com cifrao ainda truncar, se uma fonte sem cabecalho plantada ainda entrar no bundle, ou se algum teste existente passar a falhar (fonte: saida dos testes da outbox)
criado_em: 2026-10-12T19:33:30.515Z
atualizado_em: 2026-10-13T15:46:45.585Z
---

# T-243 — OP-901, OP-908: montar-contexto.js trunca instrucoes no cifrao e aceita fonte sem cabecalho pela porta nascido-no-repositorio

## Objetivo

corrigir research/ferramentas/montar-contexto.js para que (a) instrucoes.md do bundle preserve byte a byte texto com cifrao e demais caracteres especiais (OP-901) e (b) a porta nascidoNoRepositorio recuse fonte sem cabecalho, sidecar ou research-meta conforme a norma FONTES-E-ESCRITA.md (OP-908), com testes que plantam os dois casos

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Autoriza excecao a DEC-012 para esta tarefa de plataforma. Codigo e testes na outbox; instalacao pelo integrador com sha256 antes de cada escrita (modelo: T-230/T-238 resultado.md secao 1). Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio. Origens: OP-901, OP-908 (ler inteiras); caso real: bundle/instrucoes.md de T-234. Nao pode quebrar a remontagem de bundles existentes: rodar operacao.test.js e npm test antes/depois.
