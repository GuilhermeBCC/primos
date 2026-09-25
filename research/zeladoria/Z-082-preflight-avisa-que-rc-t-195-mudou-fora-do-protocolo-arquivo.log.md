---
id: research.historico.zeladoria-z-082-preflight-avisa-que-rc-t-195-mudou-fora-do-protocolo-arquivo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-082-preflight-avisa-que-rc-t-195-mudou-fora-do-protocolo-arquivo.md
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Histórico — Z-082-preflight-avisa-que-rc-t-195-mudou-fora-do-protocolo-arquivo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-24 | sistema | npm run research:preflight rodado por agente-2 no rito de conformidade de T-195, 2026-09-24 | criacao | achado em npm run research:preflight rodado por agente-2 no rito de conformidade de T-195, 2026-09-24: preflight avisa que RC-T-195 mudou fora do protocolo: arquivo vivo tem sha256 4eb84d5ea50a (bruto e LF iguais) e o log tem uma unica entrada de criacao com digest_depois 5d3a4c8a6415; mesmo mecanismo de OP-744 (corpo preenchido apos revisao-critica.js criar sem entrada) | 97599458749e |
| 2 | 2026-09-24 | revisor-integrador | T-195 | extensao | corpo preenchido (O que esta errado, O menor conserto) apos oportunidades.js criar rotear para a zeladoria | 23bd3de9b4c2 |
| 3 | 2026-09-24 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: acrescentada entrada 2 (extensao, append-only) ao .log.md de RC-T-195 registrando o preenchimento do molde: reconstrucao do molde vazio de revisao-critica.js criar reproduz 5d3a4c8a6415 (digest da entrada 1); o corpo vivo 4eb84d5ea50a e igual ao do autocommit 8bf71d0d; corpo e entrada 1 intocados, merito nao reavaliado | e0f73c3a990e |
