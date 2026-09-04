---
id: research.historico.zeladoria-z-049-metadata-js-nao-le-cabecalho-research-meta-de-python-em-vez-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-049-metadata-js-nao-le-cabecalho-research-meta-de-python-em-vez-.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — Z-049-metadata-js-nao-le-cabecalho-research-meta-de-python-em-vez-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | T-148 (proposta 1 do executor, confirmada por agente-1) | criacao | achado em T-148 (proposta 1 do executor, confirmada por agente-1): metadata.js nao le cabecalho research-meta de Python (# em vez de //), e isso impede congelar qualquer .py de research/ em bundle: medido na montagem de T-148 | f0fff5cedaef |
| 2 | 2026-09-04 | revisor-critico | T-148 (confirmacao de propostas por agente-1) | extensao | o item nasceu com corpo vazio pelo roteamento automatico da proposta 1 de T-148; preenchi 'o que esta errado' com a linha 149 de metadata.js e a medicao da montagem de T-148, e 'o menor conserto' com a generalizacao da regex para # alem de // | da23ff4341ee |
| 3 | 2026-09-04 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: resolvido: research/ferramentas/metadata.js passou a capturar o prefixo de comentario do bloco research-meta (// ou #), cobrado por retrovisor nas linhas seguintes, e a aceitar antes do marcador so o preambulo obrigatorio da linguagem (shebang e a declaracao de encoding do PEP 263). Medido antes e depois com o parser de HEAD vs o vivo: os quatro .py de research/ que cumprem o schema saiam com metadata.id null e agora resolvem (research.evidencias.gate-tautologia-rotas-16-20, research.evidencias.op172-poder-faixa-barata-vs-cara, e os dois geradores do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA). E2E: montar-contexto.js build sobre manifesto que declara os dois geradores congela ambos com origin=research, exclusions=[] e unresolvedReferences=[], com sha256 fc92f775... e 63e2758d... iguais aos que o manifesto de T-148 registrara na secao Exclusoes. Guardas de OP-197 (prosa comentada apos os campos para o bloco) e de prefixo misto conferidas em teste. Teste de regressao Z-049 em research/testes/nucleo.test.js aponta para os arquivos reais. npm test 286 (284 passam, 2 pulados, 0 falhas); research:preflight PASSOU com 4924 documentos. | 17b91f200a7f |
