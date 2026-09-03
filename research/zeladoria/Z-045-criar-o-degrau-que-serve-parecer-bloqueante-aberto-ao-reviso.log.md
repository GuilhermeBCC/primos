---
id: research.historico.zeladoria-z-045-criar-o-degrau-que-serve-parecer-bloqueante-aberto-ao-reviso
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-045-criar-o-degrau-que-serve-parecer-bloqueante-aberto-ao-reviso.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — Z-045-criar-o-degrau-que-serve-parecer-bloqueante-aberto-ao-reviso.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | manual | criacao | achado em manual: criar o degrau que serve parecer bloqueante aberto ao revisor-critico, restrito ao que trava tarefa viva, e ensinar resolver e retirar no arquivo do papel | 472492ff6ff7 |
| 2 | 2026-09-03 | auditoria-externa | ordem direta do dono, 2026-09-02, executando OP-566 | extensao | corpo preenchido no mesmo turno da criacao: a medicao (14 de 18 bloqueadas presas por parecer, 0 degraus servindo parecer, 8 labs inalcancaveis), o recorte que serve so o que trava tarefa viva, e o desenho respondendo aos cinco ramos do criterio de morte de OP-566 | 674af293ca15 |
| 3 | 2026-09-03 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Degrau 7 criado, executando OP-566 por ordem do dono. despertar.js: pareceresQueTravam + servirParecerQueTrava, avaliados dentro do laco imediatamente antes da faixa de bloqueio caido; serve so parecer bloqueante aberto cujo alvo e tarefa VIVA em bloqueada (14 hoje, nao os 103 abertos, porque 58 apontam para tarefa terminal e 24 sao varredura do legado); barra quem executou a entrega julgada (ator_entrega, ator_montagem e ator_montagem_em_curso) e autoriza o autor do parecer, com a autorizacao escrita na norma como o criterio (a) de OP-566 exige; freio de ATORES_ANTES_DE_ESCALAR igual ao da faixa de bloqueio caido; o porque traz as duas linhas de comando exatas que revisao-critica.js aceita, com resolver exigindo o que mudou no mundo e retirar exigindo por que o achado nao procede (criterio (c)); e diz explicitamente para nao reabrir a tarefa, porque reabrir e da faixa seguinte. Criterio (b) respeitado: o degrau roda depois de resultado_entregue no array, conferido por teste. FLUXO.md renumerada 7-16 para 8-17 com a secao que explica recorte, posicao, separacao e freio, e conferida contra o array por script; DESPERTAR.md secao 4 descreve a ordem de parecer; revisor-critico.md ganhou a secao 13, que ensina resolver e retirar — o arquivo se declara autossuficiente e nao mencionava nenhum dos dois, que era a causa medida em OP-566. Tres testes novos e dois ajustados. npm test 283/283 (285 testes, 2 pulados, 0 falhas), validar.js PASSOU (4845). Falta medir o criterio (e): o numero de pareceres aberta tem de cair em 7 dias. | 721b88b66457 |
