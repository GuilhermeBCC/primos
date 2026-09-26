---
id: research.historico.oportunidades-op-754-objetivo-de-tarefa-md-e-truncado-a-meio-de-palavra-t-179-cor
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-754-objetivo-de-tarefa-md-e-truncado-a-meio-de-palavra-t-179-cor.md
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# Histórico — OP-754-objetivo-de-tarefa-md-e-truncado-a-meio-de-palavra-t-179-cor.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-17 | sistema | T-179 (montagem por agente-1) | criacao | achado em T-179 (montagem por agente-1): objetivo de tarefa.md e truncado a meio de palavra: T-179 corta o enunciado falseavel em 'a pa', a ferramenta que gerou a tarefa perde o resto da medicao | 7a5c097ee6cd |
| 2 | 2026-09-17 | agente-1 | T-179 (montagem) | correcao | corpo preenchido pelo criador logo apos oportunidades.js criar (a ferramenta nao aceita corpo por flag e pede preenchimento manual antes da triagem): Oportunidade, Por que vale, Custo estimado, Criterio de morte e Busca de duplicata, com a linha exata (planejar.js:371) que faz o corte cego em 400 caracteres | 8357288881ed |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: corte cego do objetivo em planejar.js; conserto local e testavel | d1454bfd6975 |
| 4 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-206; sem esta marca a oportunidade voltaria a ser candidata | a343e67705df |
| 5 | 2026-09-25 | codex-ator-b | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/planejar.js — T-206 concluiu o conserto do corte de objetivo: planejar.js vivo marca truncamento em fronteira e preserva entradas curtas; fixture 6/6 e teste vivo 4/4 | 8d0130e066e6 |
