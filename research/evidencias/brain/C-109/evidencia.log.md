---
id: research.historico.evidencias-brain-c-109-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-109/evidencia.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-109 | criacao | dossie preparado a partir do claim legado C-109, com classificacao explicita nos eixos canonicos | b611eca16f5a |
| 2 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | ccbd963d4756 |
| 3 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 977c0eeee685 |
| 4 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | 53c6d9936555 |
| 5 | 2026-12-10 | revisor-integrador | T-330 | extensao | T-330: acrescenta o campo verificacao_formal (identidade exata de Parseval, Teorema 1, provada em Lean 4 sobre Mathlib, sem sorry, axiomas padrao) e a secao de escopo; o campo cobre so a primeira frase da afirmacao, nao RH/GRH, unitariedade, validacao numerica nem originalidade (resultado conhecido). Front matter editado a mao pelo integrador (nenhuma ferramenta insere campo) em LF, e o corpo so por overlay datado; revisao de merito RC-T-330 (sub-arq-k). | fc319a19363f |
