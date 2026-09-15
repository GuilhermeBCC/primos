---
id: research.historico.oportunidades-op-614-a-correcao-emitida-por-auditargrep-deixa-de-ser-busca-litera
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-614-a-correcao-emitida-por-auditargrep-deixa-de-ser-busca-litera.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-614-a-correcao-emitida-por-auditargrep-deixa-de-ser-busca-litera.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-152 (parecer de merito RC-T-152, agente-3, achado proprio) | criacao | achado em T-152 (parecer de merito RC-T-152, agente-3, achado proprio): a correcao emitida por auditarGrep deixa de ser busca literal quando a flag longa traz valor separado (--context 1, --max-count 2, --after-context 2) e e identica a entrada para fgrep: 3 grafias medidas | e4d50fe4bb68 |
| 2 | 2026-09-05 | revisor-critico | T-152 (degrau de merito, RC-T-152, agente-3) | extensao | corpo preenchido pelo autor do achado: as tres grafias de flag longa com valor separado e a correcao identica a entrada para fgrep foram medidas por caminho proprio, executando cada correcao como argv contra o grep real sobre corpus que contem axb e nao contem a.b | e0d5fa15b74f |
| 3 | 2026-09-14 | arquiteto | OP-614 | correcao | Registra correcao das duas metades reproduzidas: flags longas com valor separado e fgrep; inclui regressao com grep real e preservacao de opcoes de argumento opcional. | ef12d2c51f41 |
| 4 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/busca-literal.js — Parser consome argumentos obrigatorios separados sem escapar o valor da opcao; fgrep vira grep -E depois do escape. Regressao pura e execucao real das tres grafias e fgrep nao casam axb ao buscar a.b. Suite busca-literal com grep no PATH: 21 testes, 19 pass, 2 skips por abort historico nao reproduzido, 0 fail. | a20c29f973f7 |
