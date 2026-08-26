---
id: research.historico.oportunidades-op-143-bundle-papel-md-e-um-ponteiro-de-312-b-em-todos-os-bundles-m
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-143-bundle-papel-md-e-um-ponteiro-de-312-b-em-todos-os-bundles-m.md
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# Histórico — OP-143-bundle-papel-md-e-um-ponteiro-de-312-b-em-todos-os-bundles-m.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-17 | sistema | T-056 (agente-3, montador-contexto) | criacao | achado em T-056 (agente-3, montador-contexto): bundle/papel.md e um ponteiro de 312 B em todos os bundles, mas o papel do montador promete o arquivo do papel integral: em T-056 o papel real tem 7.484 B e so chega por arquivos/ | b0091758afcd |
| 2 | 2026-08-17 | montador-contexto | T-056 (agente-3) | correcao | corpo preenchido pelo montador que mediu o caso: 29 bundles medidos (312 B ou 292 B), 28 com o papel integral chegando por arquivos/ e T-050 sem o papel em lugar nenhum do bundle; duas saidas de conserto, criterio de morte e busca de duplicata contra OP-043, OP-046, OP-141, OP-117 e OP-027 | 4e98886059a2 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | ec10ac2945c5 |
| 4 | 2026-08-26 | arquiteto | OP-143, OP-196 e OP-213 | correcao | papel.md passou a conter e autenticar o documento integral do papel, independente das fontes escolhidas no manifesto | 3bfe77641246 |
