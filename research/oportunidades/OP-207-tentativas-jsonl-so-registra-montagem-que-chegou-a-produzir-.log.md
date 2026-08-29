---
id: research.historico.oportunidades-op-207-tentativas-jsonl-so-registra-montagem-que-chegou-a-produzir-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-207-tentativas-jsonl-so-registra-montagem-que-chegou-a-produzir-.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-207-tentativas-jsonl-so-registra-montagem-que-chegou-a-produzir-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-052, proposta 4 do executor agente-3, confirmada por agente-1 em RC-T-052 | criacao | achado em T-052, proposta 4 do executor agente-3, confirmada por agente-1 em RC-T-052: tentativas.jsonl so registra montagem que chegou a produzir bundle, e o portao de separacao le so ele: a tentativa de agente-3 em T-052 nao aparece e a separacao ficou correta por ausencia de registro | 34dc2927c040 |
| 2 | 2026-08-19 | arquiteto | manual | correcao | corpo preenchido por agente-1 (revisor-critico de T-052) ao encaminhar a proposta do executor agente-3 | 6b9f7181bf32 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 9f2504f136c1 |
| 4 | 2026-08-27 | sistema | oportunidades.js encerrar | reclassificacao | Absorvida pela maquina de eventos: rg -n 'function exigirSeparacao\|atoresDe\(eventos' research/ferramentas/tarefas.js mostra que exigirSeparacao recebe e consulta a cadeia eventos/*.md, inclusive transicoes para montando_contexto; a ausencia em tentativas.jsonl deixou de ser a base do portao e o criterio de morte da OP foi satisfeito. | 2d96d8993f18 |
