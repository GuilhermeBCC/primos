---
id: research.historico.oportunidades-op-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | auditoria externa do sistema, 2026-09-01 | criacao | achado em auditoria externa do sistema, 2026-09-01: o degrau 12 do despertar serve tarefa bloqueada sem olhar se a oportunidade que a bloqueou ja fechou: 13 das 21 bloqueadas esperam OP encerrada, e 66 das 75 saidas de bloqueada foram feitas a mao | 61e2f95a951c |
| 2 | 2026-09-01 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | corpo preenchido com as medicoes de 2026-09-01 (13/21 bloqueadas atras de OP encerrada, 66/75 saidas manuais, gargalo de 3508h na retrospectiva) e medido_em gravado no mesmo ato | b44f19a7a9f2 |
| 3 | 2026-09-01 | planejador | sub-auditoria-planejador | extensao | decisao do planejador registrada no corpo (aceita), com a contestacao medida: 21 bloqueadas confere; 14/21 (nao 13) atras de OP encerrada, quatro atribuicoes corrigidas e duas omissoes; despertar.js:950-975 confere | 3b75b2a358cd |
| 4 | 2026-09-01 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-146; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 25ca182c37b4 |
| 5 | 2026-09-01 | planejador | sub-auditoria-planejador | correcao | decisao do planejador regravada abaixo da linha de encaminhamento para T-146: marcarEmTarefa (planejar.js) descartou o texto da entrada #3 ao inserir a linha; conteudo identico ao da entrada #3, mais a nota do ocorrido | de2f82109a14 |
| 6 | 2026-09-07 | revisor-integrador | oportunidades.js encerrar | reclassificacao | T-146 mediu o degrau das bloqueadas e entregou o conserto, e ele esta instalado no codigo vivo. Conferido por leitura em 2026-09-07: research/ferramentas/despertar.js define ESTADOS_DE_BLOQUEIO_CAIDO (encerrada e recusada), calcula causaDoBloqueio por tarefa lendo todas as causas e nao so a ultima, serve numa faixa propria e antes da fila comum as bloqueadas cuja causa caiu, e o porque da ordem passa a nomear a oportunidade e o estado dela; o comentario do bloco credita literalmente OP-564 medida em T-146 em 2026-09-01, e o titulo da entrega e o degrau das bloqueadas passa a servir primeiro a tarefa cuja oportunidade ja fechou, e a dizer qual e a causa. Isso resolve o enunciado porque as duas condicoes que ele pedia, (a) servir primeiro e (b) dizer o estado da oportunidade na ordem, existem no codigo. Continua de pe, e sao itens posteriores e nao esta OP: Z-035, Z-036, Z-041 e Z-042 refinaram o mesmo degrau, e DEC-006 deixou sem_desfecho fora do conjunto de bloqueio caido, por decisao escrita. | d51848b92094 |
