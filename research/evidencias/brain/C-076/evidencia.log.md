---
id: research.historico.evidencias-brain-c-076-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-076/evidencia.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-076 | criacao | dossie preparado a partir do claim legado C-076, com classificacao explicita nos eixos canonicos | fbae4136692f |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | ff5e2532bcce |
| 3 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | e7343ff8189c |
| 4 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 5e32c2b998f9 |
| 5 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | 135e60aac325 |
| 6 | 2026-08-31 | executor | OP-178, conserto real em 2026-08-31 | correcao | OP-178: documentada confirmacao em fonte primaria (PREPRINT_DRAFT.md par.4.2-4.3, 6.1) de que o qualificador (condicional) de C-076 esconde dependencia de omega(P_p)=O(log p), conjectura Paley Clique ainda aberta -- nao so a GAPS-S mais fraca, com citacao de linha | 5f869fc0ec09 |
