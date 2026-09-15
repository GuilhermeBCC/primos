---
id: research.historico.oportunidades-op-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | dono | criacao | achado em dono: picos de FFT do erro k-livre caem em gamma/k, nao so gamma/2: a estrutura que o LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA mediu e o polo de zeta(s)/zeta(ks), teoria classica reproduzida | 18f9b71ea2fe |
| 2 | 2026-09-04 | dono | manual | correcao | preenchimento do corpo pelo dono: os nove picos em gamma_n/2 medidos em N=1e9, o teste discriminante em k=2,3,4 que move os picos para gamma/k, os dois geradores regeneraveis, o criterio de morte, e a secao do que NAO se sustenta (a mediana agregada contradiz a tese em k=2; o controle de embaralhamento de OP-087 pode estar medindo troca de expoente) | ebfad0dc8bee |
| 3 | 2026-09-04 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-148; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 4a700a5d77e1 |
| 4 | 2026-09-07 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-148 chegou a 'concluida' sem resolver OP-591: reproduziu os dois geradores em N=10^9 com os tres placares saindo identicos digito a digito e atacou o resultado por cinco frentes, com quatro nulos. Nao resolve o enunciado porque a entrega fecha em estado de execucao inconclusivo: o criterio de morte 1 dispara sob a leitura literal do proprio texto e em 3 de 15 variantes de estimador, e metade do controle que a OP apresenta como decisivo nao tem poder nenhum — o desaparecimento dos picos de gamma/2 em k=3 ocorre por acaso em 58 a 64 por cento dos sorteios. A tese central sobrevive, mas sobreviver a ataque nao e o mesmo que fechar a oportunidade. Continua de pe: o desfecho do lab, que a OP queria fechar como resolvida com reproducao_resultado_conhecido — research/labs/unificacao-fine-structure-alpha/lab.md segue estado_lab aberta, conferido em 2026-09-07 —, e a precedencia, ja que T-148 mediu que o caso k=2 ja e C-090, claim confirmado e promovido a R3 neste projeto, contra o que a Busca de duplicata da OP afirmava. | 9ea01469695f |
| 5 | 2026-09-14 | arquiteto | OP-594 | correcao | Os dois prefixos de SHA-256 publicados nao autenticavam os geradores. Acrescentada errata datada com hashes completos de bytes brutos medidos por Get-FileHash, preservando a afirmacao antiga e sem alterar experimento ou criterio de morte. | 683e7bc4b2b9 |
| 6 | 2026-09-14 | arquiteto | OP-595 | correcao | Busca negava C-ID para gamma/2 apesar de C-090 e de secao explicita do preprint interno. Errata registra sobreposicao de objeto e limita a alegacao de ausencia; preserva texto historico e nao atesta rigor ou originalidade. | 6968f318c344 |
| 7 | 2026-09-14 | arquiteto | OP-596 | correcao | A ambiguidade do ramo 1 persistia no documento de origem embora RC-T-148 ja tivesse decidido a leitura A; errata explicita a atribuicao unica por menor erro, preserva o texto historico e remete o redesenho do controle a OP-597. Recontagem com tolerancia-e-desempate.py reproduziu A=(0,6,0) e B=(1,6,0) em k=3. | b620d967f2fc |
