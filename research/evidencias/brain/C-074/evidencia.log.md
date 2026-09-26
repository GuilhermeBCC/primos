---
id: research.historico.evidencias-brain-c-074-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-074/evidencia.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-integrador | migracao/prepare-claim C-074 | criacao | dossie preparado a partir do claim legado C-074, com classificacao explicita nos eixos canonicos | 853611ab37de |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | bf8c23c5578d |
| 3 | 2026-08-18 | arquiteto | manual | correcao | rename obsidian/ -> legacy/ (commit 425706c) sem atualizacao de referencias: caminho reescrito com destino conferido arquivo a arquivo, 0 sem destino. Conteudo inalterado, so o prefixo. OP-170 | c430be9a63a2 |
| 4 | 2026-08-21 | arquiteto | recertificar.js legacy/brain/REGISTRY.md | correcao | legado_registry_sha256 carimbava digest anterior de legacy/brain/REGISTRY.md; recertificado no mesmo ato do ledger: o REGISTRY foi editado em 21/ago para fechar RC-C-020 (nomear artefato), RC-C-043 (enunciado que os dados sustentam) e RC-C-097 (divisao em C-097 e C-112); o ledger ja fora recertificado na hora, os dossies nao, porque ate hoje esta ferramenta so conhecia o ledger | 041ebf32f867 |
| 5 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | o dossie fixava o REGISTRY por wikilink para legacy/, pasta que o projeto pretende excluir, e pelo digest 036c032f, versao que nao existe na arvore de trabalho: o wikilink passa a apontar para a copia preservada em research/linhagens/src/ correspondente a versao que este dossie declara | b689f7663c11 |
| 6 | 2026-08-31 | agente-cientifico | T-126, execucao | extensao | o dossie tinha 4 secoes e o schema de evidencia exige 7: faltavam Enunciado-alvo, Escopo, Evidencias, Controles e ground truth e Resultado esperado e obtido, e sem elas a fase migrada nao pode ser pedida; as quatro foram preenchidas so com artefato ja existente (T-095 e o harness), sem tocar no enunciado transcrito nem nos tres digests legados | 1bd5cd222caa |
| 7 | 2026-09-01 | executor | OP-556, conserto real em 2026-09-01 | correcao | corrige atribuicao: controle do harness nao isola a, necessidade aritmetica medida em T-095 9.1 | 779bff69c036 |
| 8 | 2026-09-11 | revisor-integrador | T-137, integracao | correcao | troca a frase de conteudo de Controles e ground truth por uma de estrutura e acrescenta a Limitacoes a invariancia do veredito do harness a verdade do efeito declarado (RC-T-126 achado 1); o paragrafo da corrida e a tabela caso/controle ficam; aplicado por agente-3 sobre pre-condicao conferida (sha256 bruto 779bff69c036 = congelado), copia byte a byte de T-137/outbox/dossie/evidencia.md, em LF | 78fbf07cc346 |
| 9 | 2026-09-24 | revisor-integrador | T-187, integracao | correcao | T-187: Resultado esperado e obtido deixa de listar plan_found como obtencao; R3 e descrito como nao reconferido por este dossie, e as duas pernas como referencia nao reexecutada e medicao propria R2. Front matter e outras secoes preservados; pre-condicao e digest final conferidos. | 8ef04f1a3af8 |
| 10 | 2026-09-24 | revisor-integrador | T-188, integracao | correcao | o paragrafo Como regenerar a corrida do harness afirmava caso.json e controle.json transcritos, motor e PROVENIENCIA.md versionados e saida regeneravel; T-181 removeu o harness em 2026-09-10 e RC-T-126 achado 3 mediu que a transcricao nunca rodou como estava; o paragrafo passa a registrar que a corrida aconteceu em 2026-08-31 no motor v001-9d1da09bef44, com o comando usado, e onde a remocao esta registrada. Aplicado por agente-1 por troca de bloco, nao por copia: sha256 bruto do vivo 8ef04f1a3af8 (depois de T-187, entrada 9) difere do congelado 78fbf07cc346; o bloco antigo L204-L209 do congelado foi achado identico e unico no vivo em L207-L212, e o sufixo seguinte identico ao congelado; so esse bloco trocado pelas L204-L218 de T-188/outbox/dossie/evidencia.md (24d9e8692cf8) | b5b864eb3e86 |
| 11 | 2026-09-25 | revisor-integrador | T-207 | correcao | T-207: secao Evidencias registra divergencia entre a perna legada atribuida a c4 e o cabecalho c5 de c5_frobenius_verify.js, conforme leitura datada OP-675 e reconferencia RC-T-207 em copia congelada; transcricao legada e demais secoes preservadas; OP-794 acompanha ausencia de origem declarada. | 4a3ee5675912 |
