---
id: research.historico.oportunidades-op-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | dono | criacao | achado em dono: uma reivindicacao abandonada em executando serve a mesma ordem a todo ator para sempre: medidas 39 de 40 rodadas com ator inedito servindo T-127, zero degraus de lab alcancados, porque OP-514 desligou o muro nessa faixa e o contador segue calculado e nao usado | 1a1866d40445 |
| 2 | 2026-09-06 | dono | manual | correcao | preenchimento do corpo pelo dono: 39 de 40 rodadas com ator inedito servindo T-127 em executando medidas sobre copia da fila real, o contador calculado e nao usado em despertar.js:1111-1112, a decisao de OP-514 que criou o residuo e por que religar o muro a reintroduz, T-127 em executando desde 31/ago com zero atores na telemetria, e a declaracao de que a revisao adversarial apontou montando_contexto enquanto eu medi executando sem reconciliar as duas | 6089f1f6d087 |
| 3 | 2026-09-06 | dono | manual | correcao | acrescentada a secao Orcamento, que planejar.js recusou por o criterio de morte nomear faixa (40 rodadas) sem aritmetica conferivel: copia ~60 s, taxa ~17 s por rodada de despertar --reservar medida em corrida que estourou 600 s com 18 rodadas em duas variantes, total ~24 min de parede para as duas variantes, teto declarado de 40 min em maquina nao quiescente | 0aa0ad824651 |
| 4 | 2026-09-06 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-159; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 30709d137081 |
| 5 | 2026-09-07 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-159 chegou a 'concluida' sem resolver OP-626: foi reescopada para publicar correcao textual e declara que nao instala o conserto do freio. Nao resolve o enunciado porque a faixa executando e reivindicada continua sem freio. Continua de pe, medido por mim em 2026-09-07 no codigo vivo: research/ferramentas/despertar.js linha 1225 ainda calcula tentativasSemProgresso a partir de ATORES_ANTES_DE_ESCALAR e apenas o publica na ordem como diagnostico (linha 1289), sem vencer aresta servivel, exatamente como OP-514 decidiu; o unico freio por esgotamento nessa faixa depende de barrados e exige que o proprio ator ja tenha sido barrado, o que nunca arma com atores ineditos — que e o cenario do enunciado falseavel. O achado segue vivo e registrado em outros dois lugares que eu nao toquei: RC-T-159-r2, aberta com severidade maior, cujo titulo e que o freio proposto nao alcanca a faixa que OP-626 nomeou, e uma nota de triagem em OP-632. | a7213cab82ab |
