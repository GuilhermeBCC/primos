---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T21:34:22.395Z
atualizado_em: 2026-08-31T21:34:22.395Z
id: b2802865-8ba5-4dc9-8c2e-f1b85bfc9449
evento_id: b2802865-8ba5-4dc9-8c2e-f1b85bfc9449
tarefa_id: T-130
sequencia: 2
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T21:34:22.395Z
hash_anterior: b8906a381ee2c6e9be82558a4b85f2eb2544f29b61293d74242f92ebbffc7602
hash: d5901167c84dd357ab757dfb1f827fdcb6ae9f0b2e61d8d7e7ce4d2208fa21d8
estado_anterior: criada
estado_destino: cancelada
motivo: Cancelada por duplicata, por ordem direta do dono em 2026-08-31, citando T-128: o objeto ja esta ENTREGUE. T-128 nasceu de ordem direta do dono no mesmo dia e T-130 nasceu do revisor de T-126 (agente-2) confirmando a proposta equivalente da mesma outbox — dois canais legitimos de admissao que nao se consultam, e nenhum dos dois errou. O QUE JA EXISTE, e por isso refazer seria pagar duas vezes pelo mesmo ato: migrar.js ganhou o comando 'promote', que muda as DUAS colunas exigidas por propriedade.js (Fase para migrada e Origem atual para research), com quatro portoes cuja recusa e exercitada por teste — FASE_NAO_PROMOVIVEL, DOSSIE_DIVERGE, PARECER_BLOQUEANTE_ABERTO e DESTINO_AUSENTE — mais as guardas de ator e motivo; o portao do dossie divergente foi conferido em producao contra C-073; e depois de escrever o comando roda validateResearch e DESFAZ a escrita se reprovar. O ramo (a) do criterio de morte de T-128 foi medido e nao disparou: as tres escritas na coluna Fase sao todas de insercao e nenhuma atualiza. Estado na entrega: npm test 238 passando e validar.js passando. NADA SE PERDE COM ESTE CANCELAMENTO: o criterio de morte de T-130 exigia que o comando recusasse parecer bloqueante aberto e dossie que nao passa no compare-claim, e os dois estao implementados e testados. Se quem revisar T-128 reprovar o merito, reabrir esta linha e criar tarefa nova com o achado do parecer, e nao ressuscitar esta.
ator: arquiteto
---

# Evento 000002 — tarefa.transicao

## Motivo

Cancelada por duplicata, por ordem direta do dono em 2026-08-31, citando T-128: o objeto ja esta ENTREGUE. T-128 nasceu de ordem direta do dono no mesmo dia e T-130 nasceu do revisor de T-126 (agente-2) confirmando a proposta equivalente da mesma outbox — dois canais legitimos de admissao que nao se consultam, e nenhum dos dois errou. O QUE JA EXISTE, e por isso refazer seria pagar duas vezes pelo mesmo ato: migrar.js ganhou o comando 'promote', que muda as DUAS colunas exigidas por propriedade.js (Fase para migrada e Origem atual para research), com quatro portoes cuja recusa e exercitada por teste — FASE_NAO_PROMOVIVEL, DOSSIE_DIVERGE, PARECER_BLOQUEANTE_ABERTO e DESTINO_AUSENTE — mais as guardas de ator e motivo; o portao do dossie divergente foi conferido em producao contra C-073; e depois de escrever o comando roda validateResearch e DESFAZ a escrita se reprovar. O ramo (a) do criterio de morte de T-128 foi medido e nao disparou: as tres escritas na coluna Fase sao todas de insercao e nenhuma atualiza. Estado na entrega: npm test 238 passando e validar.js passando. NADA SE PERDE COM ESTE CANCELAMENTO: o criterio de morte de T-130 exigia que o comando recusasse parecer bloqueante aberto e dossie que nao passa no compare-claim, e os dois estao implementados e testados. Se quem revisar T-128 reprovar o merito, reabrir esta linha e criar tarefa nova com o achado do parecer, e nao ressuscitar esta.
