---
id: research.historico.evidencias-brain-c-091-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-091/evidencia.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-091 | criacao | dossie preparado a partir do claim legado C-091, com classificacao explicita nos eixos canonicos | ee71ec20e3e9 |
| 2 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | 52c62a528863 |
| 3 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | ecf1317c5e37 |
| 4 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | 2dbef9712750 |
| 5 | 2026-11-23 | revisor-integrador | T-288 (OP-981, RC-T-288) | extensao | nota datada 2026-11-23 entre Limitacoes e Proveniencia, aplicada como entregue (T-288, RC-T-288 sem bloqueante): a forma C_inf dá 1/2+eta(1/2) em k=2; parcela i=2 provada, parcela i=1 condicional a H1, entao a fonte analitica da constante segue condicional; numerico ate N 7,9e15 dá C 1,10585 contra limite 1,10490; limiar de 0,3 por cento descritivo, nao pre-registrado; defeito do 1/2 no enunciado apontado e deixado a OP-982; atualizado_em 2026-11-23; enunciado, estado_epistemico, rigor e legado_* intocados | ac7cbe8ffa65 |
| 6 | 2026-11-23 | revisor-integrador | T-290 (OP-981, RC-T-290) | extensao | paragrafo datado ao fim da nota de T-288, em CRLF mantido: fonte analitica da constante 1,1048986 condicional a Prop. 4.1 de LWY (preprint v1) e ao Teorema A de T-288; H1 segue hipotese ate T-292; enunciado, estado_epistemico, rigor, originalidade e legado_* intocados | 4f28fa4fe2f4 |
| 7 | 2026-11-23 | revisor-integrador | T-293 (OP-981, RC-T-293), integrador-t293 | extensao | Atualizacao T-293 ao fim da nota de T-288, CRLF mantido (git diff --stat: 4 insercoes, 71 CR em 72 linhas): pendencia de Perron e de Fouvry-Iwaniec fechada, leitura de Vaaler e van der Corput no original continua aberta (OP-985); sem promocao a claim; enunciado, estado_epistemico, rigor, originalidade e legado_* intocados | c3a4d8cc7f43 |
| 8 | 2026-11-23 | revisor-integrador | T-294 (RC-T-294), integrador-t294 | extensao | nota datada Atualizacao T-294 antes de Proveniencia e reproducao (CRLF mantido, 71 para 75 CR, 4 linhas): Vaaler e G-K lidos no original, constante C=10 derivada pelo executor, A.6 aberto; enunciado, estado_epistemico, rigor e legado_* intocados; sem promocao a claim | 745a35dfdaea |
| 9 | 2026-11-23 | revisor-integrador | T-296 (RC-T-296), integrador-t296 | extensao | bullet Atualizacao T-296 na secao Nota datada 2026-11-23, antes de Proveniencia e reproducao (linha 73; CRLF mantido, 75 para 80 CR em 80 linhas, git diff 5 insercoes); condicao LWY segue sem promocao; enunciado, estado_epistemico, rigor e legado_* intocados; cotas e rearranjo conferidos por comando, pendencias listadas | cf4cdf303bed |
| 10 | 2026-11-24 | revisor-integrador | T-291 (RC-T-291), integrador-t291 | extensao | atualizacao T-291 antes de Proveniencia e reproducao (linha 78, CRLF mantido, 80 para 86 linhas): parcela eta(1/2) com credito a Sarkozy 1985 via Sander 1992; 1/2, soma e forma geral nao achados; enunciado, estado_epistemico, rigor, originalidade e legado_* intocados; originalidade segue nao_avaliada (so decisao humana a muda); atualizado_em 2026-11-24 | 7eb60a950f38 |
| 11 | 2026-11-24 | revisor-integrador | T-298 | extensao | integrador-t298 aplica a nota A3 de RES-T-298 (Atualizacao T-298): eta(1/2) conferida contra Sander Mathematika 39 Teorema 1; H1* por Sander com deducao sustentada no merito (RC-T-298), sem promocao; ausencia do 1/2 com profundidade declarada; arquivo CRLF preservado; enunciado, estado_epistemico, rigor, originalidade e legado_* nao tocados. | 35420c9b228f |
| 12 | 2026-11-27 | revisor-integrador | T-306 (RC-T-306), integrador-t306 | extensao | Atualizacao T-306 antes de Proveniencia e reproducao (CRLF mantido, 91 para 97 linhas, atualizado_em 2026-11-27): reconciliacao com P-007 provada por definicao; OP-982 confirmada por t306-op982.js (produto 0,6048986, soma 1,1048986), correcao do enunciado so vale no REGISTRY legado e nao se aplica em fase preparada (propriedade.md linha 181); 1,14 e janela N 1e4..3e6 (media 1,14112, mediana 1,13963; RC-T-306 achado 2), script do critico fora do repositorio; convivencia: nota datada em dossie preparado e leitura/documentacao, sem transicao cientifica, igual as de T-288 a T-298; enunciado, estado_epistemico, rigor, originalidade e legado_* intocados | 283ae714f7ab |
