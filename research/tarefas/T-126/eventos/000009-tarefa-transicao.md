---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-01T13:09:56.141Z
atualizado_em: 2026-09-01T13:09:56.141Z
id: ae265464-6d7e-4a52-9610-02801ccd9e5b
evento_id: ae265464-6d7e-4a52-9610-02801ccd9e5b
tarefa_id: T-126
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-01T13:09:56.141Z
hash_anterior: 5d1c765483cc7b37e8d8022c0287b1e3e3591a86474805bab474f1b2af53fc5d
hash: 9d365b7e99e5fe22a755bbb3c6c982d4276a40cca20c2eaa0eaa919892291eb3
estado_anterior: em_revisao
estado_destino: bloqueada
motivo: Conformidade NAO atestada. Parei no item 6 da ordem de verificacao do revisor-integrador: RC-T-126 esta 'aberta' com severidade 'bloqueante' (achados 1 e 2), e o papel proibe rebaixar severidade — nao reavaliei o merito, que e do revisor-critico. O item 1 tambem reprova por conta propria: bundle/prova-contexto.md L69-L77 traz '## Exclusoes' e '## Referencias nao resolvidas' VAZIAS enquanto research/tarefas/T-095/outbox/resultado.md, research/schemas/execucao.schema.md, research/ferramentas/harness/motor.py, SRC-BRAIN-REGISTRY-036C032F.md e research/evidencias/brain/C-074/evidencia.md estao todas fora do bundle — conferido por find, zero resultados. Nao devolvi porque 'em_revisao' nao tem aresta para 'devolvida' no grafo (tarefas.js NEXT.em_revisao = em_conformidade, falhou, cancelada, bloqueada), e nao rejeitei com 'falhou' porque o proprio parecer mede que o dossie esta completo e correto, compare-claim --claim C-074 devolve ok:true, os tres digests estao intactos e nenhum ramo do criterio de morte disparou: 'invalida em parte, nao no todo'. O conserto nomeado e de redacao e atribuicao, nao de medicao nova, e cabe em reescopo. Registrei OP-556 porque o achado 2 era o unico dos bloqueantes sem carregador fora da pasta (achado 1 -> OP-528, achado 4 -> OP-527, propostas 3 e 4 -> OP-525/OP-526). O defeito de fluxo separado — em_revisao sem saida de devolucao — foi para a zeladoria como Z-028. Executor foi 'arquiteto' (executor == montador, declarado no evento 000003); merito por agente-2; agente-1 nunca tocou esta tarefa antes.
ator: agente-1
oportunidade: OP-556
---

# Evento 000009 — tarefa.transicao

## Motivo

Conformidade NAO atestada. Parei no item 6 da ordem de verificacao do revisor-integrador: RC-T-126 esta 'aberta' com severidade 'bloqueante' (achados 1 e 2), e o papel proibe rebaixar severidade — nao reavaliei o merito, que e do revisor-critico. O item 1 tambem reprova por conta propria: bundle/prova-contexto.md L69-L77 traz '## Exclusoes' e '## Referencias nao resolvidas' VAZIAS enquanto research/tarefas/T-095/outbox/resultado.md, research/schemas/execucao.schema.md, research/ferramentas/harness/motor.py, SRC-BRAIN-REGISTRY-036C032F.md e research/evidencias/brain/C-074/evidencia.md estao todas fora do bundle — conferido por find, zero resultados. Nao devolvi porque 'em_revisao' nao tem aresta para 'devolvida' no grafo (tarefas.js NEXT.em_revisao = em_conformidade, falhou, cancelada, bloqueada), e nao rejeitei com 'falhou' porque o proprio parecer mede que o dossie esta completo e correto, compare-claim --claim C-074 devolve ok:true, os tres digests estao intactos e nenhum ramo do criterio de morte disparou: 'invalida em parte, nao no todo'. O conserto nomeado e de redacao e atribuicao, nao de medicao nova, e cabe em reescopo. Registrei OP-556 porque o achado 2 era o unico dos bloqueantes sem carregador fora da pasta (achado 1 -> OP-528, achado 4 -> OP-527, propostas 3 e 4 -> OP-525/OP-526). O defeito de fluxo separado — em_revisao sem saida de devolucao — foi para a zeladoria como Z-028. Executor foi 'arquiteto' (executor == montador, declarado no evento 000003); merito por agente-2; agente-1 nunca tocou esta tarefa antes.
