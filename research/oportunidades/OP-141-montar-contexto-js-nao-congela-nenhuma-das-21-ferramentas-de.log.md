---
id: research.historico.oportunidades-op-141-montar-contexto-js-nao-congela-nenhuma-das-21-ferramentas-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-141-montar-contexto-js-nao-congela-nenhuma-das-21-ferramentas-de.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-141-montar-contexto-js-nao-congela-nenhuma-das-21-ferramentas-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-047 | criacao | achado em T-047: montar-contexto.js nao congela nenhuma das 21 ferramentas de research/ferramentas/: o metadado delas vive em // research-meta, parseMarkdownFile devolve null, a fonte vira referencia nao resolvida e o build retorna OK assim mesmo | 6b7ea6a30032 |
| 2 | 2026-08-16 | montador-contexto | T-047 | extensao | corpo preenchido no mesmo turno da criacao: oportunidade, por que vale, custo, criterio de morte e busca de duplicata, com as tres medicoes (parseMarkdownFile null, mountContext de teste com unresolved+exclusions e retorno OK, 0 de 27 bundles citando research/ferramentas) | f32c7b902b7e |
| 3 | 2026-08-18 | arquiteto | manual | correcao | conserto aplicado pelo arquiteto (parseResearchMeta em metadata.js + legacy/ em montar-contexto.js); OP segue aberta pelo residuo declarado | 9ad634eeb3db |
| 4 | 2026-08-24 | planejador | triagem OP-121..OP-240 de 2026-08-24 | consolidacao | triagem localizou artefato resolvente ja integrado e registrou o encerramento para retirar sintoma absorvido da fila | 56d0999ee011 |
