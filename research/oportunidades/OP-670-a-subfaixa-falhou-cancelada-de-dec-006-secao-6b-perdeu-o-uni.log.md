---
id: research.historico.oportunidades-op-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | revisao adversarial da migracao do passivo de DEC-006 7.3, achado 2; conferido por zelador em 2026-09-07 | criacao | achado em revisao adversarial da migracao do passivo de DEC-006 7.3, achado 2; conferido por zelador em 2026-09-07: a subfaixa falhou/cancelada de DEC-006 secao 6b perdeu o unico caso vivo com o encerramento de OP-018 e ficou sem portador: nenhuma oportunidade forca a decisao e nenhum canal a carrega | feb314f9d029 |
| 2 | 2026-09-07 | zelador | zelador, mesma rodada da criacao | extensao | corpo preenchido no mesmo turno da criacao: enunciado falseavel, medicao propria (grep subfaixa em research/governanca as 21:00:44, censo de estados as 21:08:58, censo de tarefas as 21:07:30, as tres em_tarefa e suas tarefas as 21:07:41), custo, criterio de morte, busca de duplicata contra OP-651/OP-018/OP-233 e DECISOES-PENDENTES, e a secao do que nao se sustenta | 3561d74e9cb2 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: portador vivo da decisao aberta de DEC-006 6b; ganhou casos nesta rodada com as OPs roteadas a tarefas bloqueadas | 904d68e81616 |
| 4 | 2026-11-28 | revisor-integrador | T-310 conformidade | extensao | evidencia nova (T-310, integrador-T310-s1): T-310 falha por criterio de morte e OP-1020 nasceu como origem; oportunidades.js sem-desfecho recusa a faixa falhou, OP-1020 fica em_tarefa. Mais uma instancia do vao de DEC-006 6b, sem tratar por analogia | 904d68e81616 |
| 5 | 2026-11-28 | planejador | planejador-OP670-s1 | extensao | ordem do dono em chat 2026-11-28 e DEC-009 secao 4: a leitura 'decisao do dono' de 2026-09-23 deixa de valer; registra a medicao de 4 OPs presas (OP-1020/T-310, OP-681/T-176, OP-598/T-150, OP-694/T-179) e encaminha a OP a tarefa | 335d99dafc4e |
| 6 | 2026-11-28 | planejador | planejar.js | reclassificacao | triada por planejador-OP670-s1; aceita pelo planejador e encaminhada para T-311; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 20dd80d55137 |
| 7 | 2026-11-28 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-311/outbox/resultado.md — integrador-T311-s1: T-311 concluida e quorum ATINGIDO com 3 linhagens (catraca-normativa.js quorum --id T-311); node --test oportunidades-faixa-falhou-cancelada.test.js deu 6 pass 0 fail; criterio de morte da OP-670 reconferido: grep subfaixa em oportunidades e zeladoria acha so OP-670 em_tarefa, OP-681 sem_desfecho e OP-854 aberta (esta cita a faixa como contexto de T-179, nao e o enunciado de 6b), e a decisao veio do fluxo, nao do dono, por DEC-009 secao 4; artefato produzido por cientifico-T311-s1. Nota para a Decisao (proposta 2 de T-311, terceiro texto de Z-111 parte 2): a leitura de 2026-09-23 de que a faixa falhou/cancelada e decisao do dono deixou de valer; desde 2026-11-28 a regra esta em FLUXO.md secao 7 e no item 10 do papel do integrador, decidida por T-311 | d026ccbd1335 |
| 8 | 2026-11-28 | revisor-integrador | integrador-T311-s1 | extensao | nota de encerramento escrita na Decisao (proposta 2 de T-311, terceiro texto de Z-111 parte 2): a leitura de 2026-09-23 de que a faixa e do dono deixou de valer, a regra esta em FLUXO secao 7 | b3a9051b13f4 |
