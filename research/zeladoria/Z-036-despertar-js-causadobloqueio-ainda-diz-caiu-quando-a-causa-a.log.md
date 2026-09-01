---
id: research.historico.zeladoria-z-036-despertar-js-causadobloqueio-ainda-diz-caiu-quando-a-causa-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-036-despertar-js-causadobloqueio-ainda-diz-caiu-quando-a-causa-a.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-036-despertar-js-causadobloqueio-ainda-diz-caiu-quando-a-causa-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: despertar.js causaDoBloqueio ainda diz 'caiu' quando a causa anterior esta aceita ou em_tarefa: 4 das 21 bloqueadas reais receberiam ordem de reabrir | a21e3c35fe23 |
| 2 | 2026-09-01 | auditoria-externa | revisao adversarial de a35b6110 e bee0468d, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: causa, medicao da revisao adversarial de 2026-09-01 e o menor conserto com verificacao | 9227749b905b |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: causaDoBloqueio (despertar.js) passou a apurar o estado de todas as causas anteriores via estadoDaOportunidade e a considerar viva toda causa fora de ESTADOS_DE_BLOQUEIO_CAIDO (aberta, aceita, em_tarefa, nao localizada); caiu so sem causa viva. A ordem ganhou causas_anteriores_vivas com estado; titulo e porque distinguem anterior aberta (portao barra, --superar-bloqueio) de anterior aceita/em_tarefa (portao nao barra, obstaculo continua). Teste Z-036 em operacao.test.js (OP-9101 aceita, OP-9102 encerrada): bloqueio_caiu false, OP-9101 (aceita) citada, titulo 'ainda aceita'. Z-035, OP-564 x2 e Z-034 seguem passando; npm test 271/271 (273 testes, 2 pulados), validar.js PASSOU (4765). | 6c7f886c6db1 |
