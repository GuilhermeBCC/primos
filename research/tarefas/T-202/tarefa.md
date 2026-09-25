---
id: T-202
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-202
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, numa fixture, uma ordem de esgotamento que nomeie o subator `sub-codex-ator-d-a` ainda produzir, para esse nome e tarefa, a recusa '--tarefa e exclusivo do subator' antes de qualquer guarda de lease ou estado; ou se um ator comum (sem prefixo `sub-`) passar a ser aceito com `--tarefa`.
criado_em: 2026-09-25T01:45:49.318Z
atualizado_em: 2026-09-25T06:48:57.553Z
---

# T-202 — a guarda de --tarefa do despertar aceita so sub-agente-*, e nomearSubator cunha sub-<pai>-<sufixo> para qualquer pai (OP-767)

## Objetivo

Depois do conserto, um subator cunhado por `nomearSubator` para um pai que nao comeca com `agente-` (ex.: `sub-codex-ator-d-a`) passa pela guarda de `--tarefa` de `despertar()` e chega as guardas de lease e estado, e um ator comum continua recusado.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-767-*.md. Causa medida pelo planejador por leitura (grep, 2026-09-24): `despertar.js:1574` testa `/^sub-agente-[a-z0-9-]+$/i`, e `nomearSubator` (`despertar.js:570-577`) devolve `sub-${pai}-${sufixo}` para qualquer pai; `sub-codex-ator-d-a` nao casa. Reproduza isso em fixture antes de consertar — a leitura do planejador nao e medicao. Entradas: research/ferramentas/despertar.js (despertar, nomearSubator, subatoresConhecidos), testes de esgotamento em research/testes/operacao.test.js. Saidas: copia corrigida e teste de fixture na outbox. Menor conserto: a guarda aceitar exatamente os nomes que nomearSubator produz (ou conferir o nome contra a ordem de esgotamento que o alocou), sem abrir --tarefa a ator comum. NAO fazer: nao relaxar a guarda para qualquer ator; nao mexer na lease de rodada nem na regra de uma rodada, uma ordem (Z-063). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
