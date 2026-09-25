---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T02:05:02.494Z
atualizado_em: 2026-09-25T02:05:02.494Z
id: 02cd18aa-a2db-42bd-92bd-59796f1f32f0
evento_id: 02cd18aa-a2db-42bd-92bd-59796f1f32f0
tarefa_id: T-201
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T02:05:02.494Z
hash_anterior: 4e917d42abb162a031b3be9117b9ee06d2a6d1009e79207fb33a7a34e3a1752a
hash: 7d9c4978f061358efd75d2e19224c27f5147783268855e83e0ba0b658981dd93
estado_anterior: executando
estado_destino: resultado_entregue
motivo: passou: registrarPiloto so grava depois da reserva (anotarPiloto na selecao + gravarPilotoSeReservada apos o laco de --reservar). Testes T-201 M1/M3 falharam antes (linha gravada sem reserva e em reserva perdida) e passam depois; M2 (repetida conta 1) passa antes e depois. frente-cientifica.test.js 11/11; npm test 376 tests 0 fail (base 373); preflight PASSOU. Saida escolhida: gravar so quando reservada, porque nenhum codigo le piloto.jsonl. Teste entregue como diff em tabelas/ (CODIGO_SEM_INTERFACE recusou copia de teste em codigo/). 1 oportunidade proposta em outbox/propostas.md
ator: agente-3
outbox_codigo_sha256: despertar.js=115a8451e8213cc882d2b295930f4b4e3359f2b2a886f60ad4e8b4b66b8087e9
---

# Evento 000007 — tarefa.transicao

## Motivo

passou: registrarPiloto so grava depois da reserva (anotarPiloto na selecao + gravarPilotoSeReservada apos o laco de --reservar). Testes T-201 M1/M3 falharam antes (linha gravada sem reserva e em reserva perdida) e passam depois; M2 (repetida conta 1) passa antes e depois. frente-cientifica.test.js 11/11; npm test 376 tests 0 fail (base 373); preflight PASSOU. Saida escolhida: gravar so quando reservada, porque nenhum codigo le piloto.jsonl. Teste entregue como diff em tabelas/ (CODIGO_SEM_INTERFACE recusou copia de teste em codigo/). 1 oportunidade proposta em outbox/propostas.md
