---
id: research.historico.zeladoria-z-033-planejar-js-380-marcaremtarefa-apaga-tudo-que-existe-abaixo-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-033-planejar-js-380-marcaremtarefa-apaga-tudo-que-existe-abaixo-.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-033-planejar-js-380-marcaremtarefa-apaga-tudo-que-existe-abaixo-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: planejar.js:380 marcarEmTarefa apaga tudo que existe abaixo de '## Decisão' ao gravar a marca 'Aceita pelo planejador' | 38be14f7e810 |
| 2 | 2026-09-01 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: causa em planejar.js:380 e medicao (16 OPs com a marca, 11 sem nada mais sob Decisão); menor conserto e verificacao | 1cf9eed484bd |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver, auditoria-externa | correcao | correcao: a citacao de codigo no corpo tinha uma quebra de linha real no lugar do escape (colapso do shell ao preencher); reescrita em palavras | f1a87bc2c0b6 |
| 4 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: marcarEmTarefa (planejar.js) passou a inserir a marca 'Aceita pelo planejador' logo abaixo do titulo '## Decisão' e a preservar todo o texto que ja existia ali (texto.slice(0,fim) + decisao + texto.slice(fim)); sem titulo, cria a secao no fim como antes. Regressao em research/testes/planejar.test.js (novo arquivo, registrado em test/run.js): o primeiro teste FALHA contra o planejar.js anterior (git show HEAD) e PASSA no atual. npm test 265/265 (267 testes, 2 pulados, 0 falhas), validar.js PASSOU (4744 documentos). | 980778d98c3f |
