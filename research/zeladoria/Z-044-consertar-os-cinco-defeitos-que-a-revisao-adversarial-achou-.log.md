---
id: research.historico.zeladoria-z-044-consertar-os-cinco-defeitos-que-a-revisao-adversarial-achou-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-044-consertar-os-cinco-defeitos-que-a-revisao-adversarial-achou-.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — Z-044-consertar-os-cinco-defeitos-que-a-revisao-adversarial-achou-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | manual | criacao | achado em manual: consertar os cinco defeitos que a revisao adversarial achou em Z-043: parser de medidas, oportunidade emitida sem criterio de morte, dois papel_alvo errados, laco sem try catch e o teste que e grep de fonte | bf11797b5734 |
| 2 | 2026-09-02 | auditoria-externa | revisao adversarial de 1c3e62a8, 2026-09-02 | extensao | corpo preenchido no mesmo turno da criacao: a ordem dos cinco consertos, com a observacao de que parser e criterio de morte sao muros em serie e que o parser precede tudo | d77dc51fed7e |
| 3 | 2026-09-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Cinco consertos. (1) PARSER: medidasAnteriores usa matchAll e toma a ULTIMA ocorrencia do marcador, e marcador sem par legivel deixa de contar como base; era a prosa de exemplo que a ferramenta imprime que estava sendo capturada, e por isso melhoraram e pioraram nunca foram nao-vazios em producao. (2) CRITERIO DE MORTE: emitir passa secoes.morte derivada do proprio achado; provado por dry-run com deps.criar e planejar.triar que as duas OPs emitidas eram RECUSADAS antes (sem criterio de morte declarado, obrigatorio em todo tipo) e sao ACEITAS depois. (3) PAPEL: bloqueios-abertos e funil-de-pesquisa-seco passam para diretor, com a razao no codigo citando OP-566 e o contrato do diretor. (4) TRY CATCH por item no laco, empurrando chave e motivo para ignoradas: o proximo campo obrigatorio custa uma linha em vez de derrubar a emissao. (5) LIMIAR E TESTES: o gatilho conta FRENTES e nao medidas — op_abertas sai por ser a soma que inclui as classes, e as def_* contam como uma; medido nos tres pares reais com o parser consertado, os dois de ruido dao 1 frente e o unico com passivo crescendo da 3, entao limiar 2 discrimina. O portao de papel_alvo deixou de ser grep do texto-fonte e passou a iterar achados() com sete cenarios, conferindo o campo no objeto contra research/governanca/papeis; a fixture foi reescrita na forma que medir() realmente devolve (hipoteses_testadas e Array, sem os campos inventados), o que torna o doesNotThrow nao-vacuo. Testes novos: papel_alvo por comportamento, sobrevivencia a triagem, e frentes contra ruido colinear. npm test 280/280 (282 testes, 2 pulados, 0 falhas), validar.js PASSOU (4803). | 2655ba4a530e |
