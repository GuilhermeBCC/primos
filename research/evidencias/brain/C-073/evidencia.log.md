---
id: research.historico.evidencias-brain-c-073-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-073/evidencia.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-073 | criacao | dossie preparado a partir do claim legado C-073, com classificacao explicita nos eixos canonicos | dc88c70476a8 |
| 2 | 2026-08-15 | arquiteto | OP-051 | correcao | transcricao acompanha a fonte: expoente 1.44 e densidade final 1.53%, medidos rodando 25_densidade_nula_3d.py (alpha ~ 1.4359) | 9aeeaddabbba |
| 3 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | d656a63f423a |
| 4 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 42b982fa6d91 |
| 5 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | 64d0f816b2f0 |
| 6 | 2026-08-31 | executor | OP-321, conserto real em 2026-08-31 | correcao | compare-claim (OP-321) achou enunciado legado divergente: hash do enunciado transcrito estava desatualizado desde 2026-08-11, corpo ja tinha o texto correto de OP-051 mas a hash nunca foi recalculada | ce792e79373c |
| 7 | 2026-11-22 | revisor-integrador | T-287 (OP-977, RC-T-287) | extensao | nota datada 2026-11-22 aplicada como entregue (T-287, OP-977, RC-T-287 sem bloqueante): o 1,44 de C-073 e a inclinacao de dois pontos d(40), d(120) de 25_densidade_nula_3d.py, reproduzida em 1,4359 por alfa-dois-pontos.js, e o mesmo estimador da cerca de 2 em N maior; expoente-limite 2 condicional a Granville-Ramare 1996 (profundidade: enunciados, provas nao lidas); atualizado_em passou a 2026-11-22; enunciado, estado_epistemico, rigor e legado_* intocados; menores 1, 3 e 4 de RC-T-287 (precisao de texto) e 5 (OP-979) ficam abertos | 80e3cb31a40d |
