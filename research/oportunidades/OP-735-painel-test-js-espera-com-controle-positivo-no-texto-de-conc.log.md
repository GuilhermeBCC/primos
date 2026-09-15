---
id: research.historico.oportunidades-op-735-painel-test-js-espera-com-controle-positivo-no-texto-de-conc
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-735-painel-test-js-espera-com-controle-positivo-no-texto-de-conc.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-735-painel-test-js-espera-com-controle-positivo-no-texto-de-conc.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | npm test isolado em research/testes/painel.test.js:1145-1160, reproduz sozinho sem nenhuma mudanca de T-154 (indexar-corpus.js/buscar-corpus.js/hibrido.js nao tocam busca-literal.js nem painel.js) | criacao | achado em npm test isolado em research/testes/painel.test.js:1145-1160, reproduz sozinho sem nenhuma mudanca de T-154 (indexar-corpus.js/buscar-corpus.js/hibrido.js nao tocam busca-literal.js nem painel.js): painel.test.js espera /COM controle positivo/ no texto de conclusao de busca-literal.js, mas a mensagem atual diz so 'instrumento operacional, NAO atestado de ausencia' -- pre-existente, achado ao rodar npm test para T-154 | da12376e26d3 |
| 2 | 2026-09-15 | arquiteto | OP-735 | correcao | A OP-615 limitou o significado do controle positivo, mas o teste do painel ainda exigia a redacao anterior. A regressao da API agora exige atesta_ausencia false e a ressalva textual, sem restaurar uma promessa de ausencia; suite painel com 36 aprovacoes. Esta entrada tambem registra o corpo preenchido da oportunidade que estava sem entrada companheira correspondente. | daecacb07702 |
| 3 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/painel.test.js — Regressao do painel alinhada ao limite epistemico da OP-615: exige controle positivo e atesta_ausencia false, sem restaurar promessa indevida. node --test research/testes/painel.test.js: 36 aprovados; npm test: 356 testes, 350 aprovados, 6 skips e zero falhas. | d1734dbc3ee5 |
