---
id: research.historico.oportunidades-op-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md
criado_em: 2026-08-18
atualizado_em: 2026-08-26
---

# Histórico — OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-065 (agente-3, montador-contexto) | criacao | achado em T-065 (agente-3, montador-contexto): montar-contexto.js nao congela .py nem .csv de outbox de tarefa concluida: o bundle de T-065 nao pode carregar o contador que T-063 escreveu, e o executor filho reescreve do zero | e7ea47ae546b |
| 2 | 2026-08-18 | montador-contexto | T-065 | extensao | corpo preenchido na mesma rodada da criacao: a medicao que sustenta o achado (parseMarkdownFile devolvendo id nulo para os dois artefatos de outbox de T-063 e id valido para os dois .md) so existe no ato da montagem, e o esqueleto vazio nao permite triagem | d3388db776ba |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 89da5c9a7673 |
| 4 | 2026-08-26 | arquiteto | OP-174 | correcao | encerrada com resolução por caminho restrita a artefatos de outbox cuja tarefa produtora está concluída; tarefa viva permanece não congelável | 1c30d6b338ea |
