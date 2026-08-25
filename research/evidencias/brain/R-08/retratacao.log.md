---
id: research.historico.evidencias-brain-r-08-retratacao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/R-08/retratacao.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — retratacao.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-retraction R-08 | criacao | retratacao R-08 preparada com classe confirmada declarada pelo revisor e artefato conferido | db8a5478b454 |
| 2 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | fb3c50f5f15b |
| 3 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | d559f92f082b |
| 4 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | ce878f682919 |
