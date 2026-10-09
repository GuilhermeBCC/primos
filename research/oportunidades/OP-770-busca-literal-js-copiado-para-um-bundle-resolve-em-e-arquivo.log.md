---
id: research.historico.oportunidades-op-770-busca-literal-js-copiado-para-um-bundle-resolve-em-e-arquivo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-770-busca-literal-js-copiado-para-um-bundle-resolve-em-e-arquivo.md
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Histórico — OP-770-busca-literal-js-copiado-para-um-bundle-resolve-em-e-arquivo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-24 | sistema | T-188 (proposta do executor agente-3, confirmada por agente-2 em 2026-09-24) | criacao | achado em T-188 (proposta do executor agente-3, confirmada por agente-2 em 2026-09-24): busca-literal.js copiado para um bundle resolve --em e --arquivo contra a raiz da copia, nao contra o cwd, e sai com CORPUS_VAZIO sem dizer qual raiz usou | d21433fedec4 |
| 2 | 2026-09-24 | revisor-critico | T-188, propor.js confirmar | extensao | corpo preenchido por agente-2 ao encaminhar a proposta 1 de T-188: oportunidade, reproducao (CORPUS_VAZIO exit 2 da raiz do repositorio contra a copia do bundle; exit 0 com cwd em bundle/arquivos), custo, criterio de morte e busca de duplicata | c0c1cf383806 |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-204; sem esta marca a oportunidade voltaria a ser candidata | 4618b651d597 |
| 4 | 2026-10-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/busca-literal.js — agente-7: node research/ferramentas/busca-literal.js buscar --termo Perron --arquivo nao-existe.md --motor node -> CORPUS_VAZIO resolvidos contra a raiz C:/Users/guilh/projects/javascript/primos, exit 2; medir-op770.js caso B corrigida nomeia a raiz, exit 0, criterio_de_morte_disparou false; sha256 da viva d494c481 = outbox de T-204; artefato produzido por agente-5 (executor de T-204), instalado por agente-7. Copias congeladas antes da instalacao (T-188) seguem com a mensagem antiga, imutaveis. | 1cb0d600b943 |
