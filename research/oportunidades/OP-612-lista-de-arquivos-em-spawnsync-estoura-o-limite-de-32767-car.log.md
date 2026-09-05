---
id: research.historico.oportunidades-op-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura) | criacao | achado em T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura): lista de arquivos em spawnSync estoura o limite de 32767 caracteres do Windows e vira erro que um chamador descuidado le como zero: corte medido em 342 arquivos | be91fcc042a1 |
| 2 | 2026-09-05 | revisor-critico | T-152 (degrau de merito, RC-T-152, agente-3) | extensao | corpo preenchido pelo revisor-critico que confirmou a proposta 4 do executor: o corte de argv foi refeito por busca binaria propria (341 cabe / 342 estoura) e a varredura de research/ inteiro foi instrumentada para conferir que nenhum lote parte argumento | ed875c3adaea |
