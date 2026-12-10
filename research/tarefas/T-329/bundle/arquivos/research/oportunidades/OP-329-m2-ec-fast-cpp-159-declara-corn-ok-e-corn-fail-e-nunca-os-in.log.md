---
id: research.historico.oportunidades-op-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | RC-T-091 (parecer de merito de T-091), medido por grep no fonte congelado do bundle | criacao | achado em RC-T-091 (parecer de merito de T-091), medido por grep no fonte congelado do bundle: m2_ec_fast.cpp:159 declara corn_ok e corn_fail e nunca os incrementa nem os imprime: o contador de falha cuja ausencia OP-288 registrou foi comecado e abandonado | 33b97b6c215a |
| 2 | 2026-08-21 | revisor-critico | RC-T-091 | extensao | corpo preenchido por agente-2 ao emitir RC-T-091; a secao Busca de duplicata foi corrigida no mesmo ato: os numeros 10 e 'nenhum resultado' vinham de grep truncado por head, os corretos sao 15 e 2 | cf62b0473dde |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d617a359f9d5 |
| 4 | 2026-08-31 | planejador | OP-329, triagem em 2026-08-31 | reclassificacao | achado confirmado real, mas o conserto exige editar m2_ec_fast.cpp, que so existe em fontes-legadas (dono-exclusivo) ou em bundles de tarefa (imutaveis por construcao) | 4b5b44665a3a |
