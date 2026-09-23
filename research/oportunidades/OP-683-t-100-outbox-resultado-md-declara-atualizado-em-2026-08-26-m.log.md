---
id: research.historico.oportunidades-op-683-t-100-outbox-resultado-md-declara-atualizado-em-2026-08-26-m
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-683-t-100-outbox-resultado-md-declara-atualizado-em-2026-08-26-m.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — OP-683-t-100-outbox-resultado-md-declara-atualizado-em-2026-08-26-m.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | RC-T-100-r2, revisao de merito de T-100 por agente-2 em 2026-09-09 | criacao | achado em RC-T-100-r2, revisao de merito de T-100 por agente-2 em 2026-09-09: T-100/outbox/resultado.md declara atualizado_em 2026-08-26 mas foi editado em 2026-09-01 e 2026-09-08 (26174 B -> 29097 B), e resultado.log.md tem uma unica entrada cujo digest_depois 3684aca30ecf e o da versao ANTERIOR ao conserto de 2026-09-08: quem reconstruir a versao corrente pelo historico recebe a pre-conserto | bb8b098eabf5 |
| 2 | 2026-09-09 | revisor-critico | RC-T-100-r2, revisao de merito de T-100 por agente-2 em 2026-09-09 | extensao | Preenchimento do corpo exigido pelo proprio ato de criacao: oportunidade, por que vale, custo, criterio de morte e busca de duplicata. A medicao que sustenta a OP entrou aqui: validar.js:465 exclui 'outbox' da varredura de digest, e por isso o preflight roda verde sobre um resultado.md cuja unica entrada de historico traz o digest da versao anterior ao conserto de 2026-09-08 | 56c2a1446c7a |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: caso em tarefa terminal; exclusao de outbox em validar.js e o objeto de OP-705 | 80a3827be909 |
