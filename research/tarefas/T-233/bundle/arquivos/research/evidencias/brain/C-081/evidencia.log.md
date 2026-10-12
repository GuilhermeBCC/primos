---
id: research.historico.evidencias-brain-c-081-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-081/evidencia.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-081 | criacao | dossie preparado a partir do claim legado C-081, com classificacao explicita nos eixos canonicos | 2b6cd0690ed9 |
| 2 | 2026-08-15 | arquiteto | OP-105 | correcao | nota de suspeicao AGENTS.md 2.4: o 1,17 nao regenera; medicao exata da 1,5512 e o rotulo O(log p) e falso por citacao. Retratacao NAO executada, pendente de OP-105 | 956af59dd5b4 |
| 3 | 2026-08-15 | arquiteto | preflight | correcao | wikilinks de OP-105/106/107 reescritos em caminho completo, exigencia do validador de links | b16220c985ff |
| 4 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | bef109186b81 |
| 5 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 78f82a9bacd7 |
| 6 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | af0327bc3b13 |
| 7 | 2026-08-31 | executor | OP-321, conserto real em 2026-08-31 | correcao | compare-claim (OP-321) achou evidencia legada divergente: REGISTRY ganhou o aviso de retratacao pendente por OP-105 apos a preparacao do dossie e a transcricao verbatim nunca foi atualizada, so a secao Limitacoes | de149197062f |
