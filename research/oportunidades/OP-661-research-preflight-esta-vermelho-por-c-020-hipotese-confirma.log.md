---
id: research.historico.oportunidades-op-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-661-research-preflight-esta-vermelho-por-c-020-hipotese-confirma.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-124 | criacao | achado em T-124: research:preflight esta vermelho por C-020 (hipotese confirmada no escopo exige R3 ou R4) desde antes desta rodada, e toda entrega que passar por ele entrega com o portao ja falhando | 19b43209633c |
| 2 | 2026-09-07 | arquiteto | manual | correcao | corpo preenchido pelo revisor-critico ao confirmar PROP-T-124 (agente-2): oportunidade, por que vale, custo, criterio de morte e busca de duplicata | aa821a9ade5b |
| 3 | 2026-09-08 | planejador | planejar.js | reclassificacao | triada por arquiteto; aceita pelo planejador e encaminhada para T-175; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 13a2d246b69d |
| 4 | 2026-09-11 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-175 chegou a 'concluida' sem resolver OP-661: T-175 respondeu o primeiro recorte: C-020 rebaixado a apoiado_parcialmente com R2, e validar.js/preflight deixaram de listar a linha de C-020 (PASSOU 5906 docs em 2026-09-11T15:16:53Z). Nao resolve a OP porque o recorte que ela custeia e cujo criterio de morte mede, separar na saida do preflight o erro herdado do erro da rodada, ficou fora do escopo de T-175 por decisao da propria tarefa (exigiria decisao normativa sobre AGENTS.md secao 3) e nenhuma tarefa o executou. | f8ff944cb02e |
