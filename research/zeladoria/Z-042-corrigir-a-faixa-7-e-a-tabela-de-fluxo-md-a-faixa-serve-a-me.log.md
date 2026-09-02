---
id: research.historico.zeladoria-z-042-corrigir-a-faixa-7-e-a-tabela-de-fluxo-md-a-faixa-serve-a-me
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-042-corrigir-a-faixa-7-e-a-tabela-de-fluxo-md-a-faixa-serve-a-me.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — Z-042-corrigir-a-faixa-7-e-a-tabela-de-fluxo-md-a-faixa-serve-a-me.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | manual | criacao | achado em manual: corrigir a faixa 7 e a tabela de FLUXO.md: a faixa serve a mesma pasta toda rodada, fura a guarda do modo vinculado, varre o acervo 32 vezes por rodada, e a tabela troca criada com contexto_pendente | df0f17cbdfc7 |
| 2 | 2026-09-02 | auditoria-externa | revisao adversarial de bb50783c, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: os cinco achados da revisao adversarial de bb50783c com a medicao de cada um, mais os menores do mesmo lote, e o conserto em seis pontos com a verificacao | cde42a132d3e |
| 3 | 2026-09-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Seis pontos, todos medidos. FOME: a faixa 7 pula candidata ja servida a ATORES_ANTES_DE_ESCALAR atores distintos sem transicao (atoresQueBateram, telemetria que registrarTentativa ja grava), com recusa nomeada, e a tarefa continua servivel no degrau 12; teste Z-042 com duas rodadas --reservar e a terceira caindo para a montagem. VINCULADO: faixa 7 guardada por !tarefaAlvo; teste Z-042 conferindo que --tarefa devolve null e que o despertar livre continua servindo. CUSTO: pareceres calculados uma vez por rodada por revisao-critica.bloqueios, preguicoso, em vez de uma varredura de research por tarefa bloqueada; medido em selecionar sobre a fila real com as faixas altas excluidas: 4100/3641/3469 ms antes contra 553/484/489 ms depois, mesma ordem servida (T-143). TABELA: 10 e 11 corrigidos, linha 0 da zeladoria, escalada fora da numeracao, conferida por script (scratchpad/conferir-tabela.js) e nao por leitura. NUMEROS: 23 com decomposicao, 5 de 5, e o argumento da terceira condicao reescrito para citar PARECER_BLOQUEANTE_ABERTO quatro degraus depois. DEC-004: anotacao fora da lista, fontes citadas, dois instantes datados. Provado que os testes discriminam: os dois novos falham contra o despertar.js de bb50783c, e o controle do parecer falha contra a variante intermediaria (faixa 7 sem a condicao de parecer). npm test 276/276 (278 testes, 2 pulados, 0 falhas), validar.js PASSOU (4785, 0 avisos). | b518e9362d2a |
