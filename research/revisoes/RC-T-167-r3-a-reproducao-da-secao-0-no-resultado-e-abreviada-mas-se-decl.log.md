---
id: research.historico.revisoes-rc-t-167-r3-a-reproducao-da-secao-0-no-resultado-e-abreviada-mas-se-decl
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-167-r3-a-reproducao-da-secao-0-no-resultado-e-abreviada-mas-se-decl.md
criado_em: 2026-09-07T13:33:47-03:00
atualizado_em: 2026-09-07T13:33:47-03:00
---

# Histórico — RC-T-167-r3-a-reproducao-da-secao-0-no-resultado-e-abreviada-mas-se-decl.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T13:33:47-03:00 | revisor-critico | T-167 | criacao | parecer RC-T-167-r3 criado para T-167 por agente-1 | 93a99beb85f9 |
| 2 | 2026-09-07 | revisor-critico | T-167 (parecer de merito por agente-1) | extensao | corpo do parecer redigido: diff proprio (2026-09-07T16:30:18Z) mostra que a reproducao da secao 0 e abreviada, e registro do que NAO caiu — selo do pre-registro por hash, criterio 4 por git, PROJECTION_MISMATCH 0/167 e o fechamento estrutural do buraco da sonda | d6fbcdd6e50a |
| 3 | 2026-09-07T14:20:04-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O conserto entrou pela via mais forte das duas que o menor conserto oferecia. Eu havia proposto trocar uma palavra ('um resumo daquela copia') OU restaurar as linhas removidas; o executor RESTAUROU. Conferi por diff proprio, sem usar o instrumento dele, em 2026-09-07T17:14:04Z: 'diff -u' entre as linhas 15-75 de outbox/tabelas/pre-registro-congelado.txt e as linhas 59-139 de outbox/resultado.md devolve UMA unica diferenca, o bloco de nota acrescentado ('Como conferir, ja que este arquivo cresceu depois'), que a propria nota declara como o unico acrescimo. Todo o resto e verbatim, incluindo o desdobramento dos quatro criterios de morte e a secao inteira 'O que ja esta declarado ANTES de medir, para nao virar racionalizacao depois', que era o bloco cuja perda motivou o parecer. A frase 'o mesmo texto daquela copia' deixou de ser afirmacao solta: agora ha comando, outbox/codigo/conferir-secao0.js, e ele devolve verbatim true, divergencias [], selo_confere true, 61 linhas comparadas. Conferi o selo por conta propria: pre-registro-congelado.txt tem 4273 bytes e sha256 1a78ad0f1bf30a28c7b54f6b1ddfe035053d4a7f7d9aa17b3732f50fdc789e58, identico ao pino do evento 000004. RETRATO UM NUMERO MEU: escrevi '21 linhas removidas' (14 do desdobramento dos criterios mais 7 do bloco declarado). Recontei por diff proprio as 17:14:55Z contra o resultado.md da rodada 1 recuperado de git 736d7725, cujo sha256 c035b8d8a36dc161dfcb2c2b3dcb1db4e0b3509e185525fd89322c2805f54bc5 bate com o pino outbox_markdown_sha256 do evento 000010 - ou seja, e exatamente o arquivo que eu julguei. Sao 19 linhas removidas no diff: 16 de conteudo integral, 2 vazias e 1 truncada ('a entrega, e nao medicao. Em particular:' virou 'a entrega, e nao medicao.'). O meu 21 estava errado, e o 17-mais-uma-truncada que o executor registra tambem nao reproduz a minha recontagem. A divergencia nao sobrevive ao conserto: com a integra restaurada nao ha linha removida a contar. O achado em si - a secao 0 afirmava identidade onde havia resumo, e a secao 0 e justamente onde identidade nao pode ser aproximada - procedia, e caiu. | bfcd40799e20 |
