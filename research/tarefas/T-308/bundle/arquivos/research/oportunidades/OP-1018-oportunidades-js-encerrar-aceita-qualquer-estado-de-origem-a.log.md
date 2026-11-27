---
id: research.historico.oportunidades-op-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Histórico — OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-27 | sistema | T-305 e T-306 (integrador encerrou OP-1010, OP-1012, OP-1000, OP-982 a partir de aberta; medido por grep estado nos .md e leitura de oportunidades.js:378-410) | criacao | achado em T-305 e T-306 (integrador encerrou OP-1010, OP-1012, OP-1000, OP-982 a partir de aberta; medido por grep estado nos .md e leitura de oportunidades.js:378-410): oportunidades.js encerrar aceita qualquer estado de origem (aberta, recusada, sem_desfecho) e nao confere papel, mas protocolo oportunidades.md secao 5 so tem aceita->encerrada e em_tarefa->encerrada | 43d16f506da3 |
| 2 | 2026-11-27 | arquiteto | T-305/T-306 | extensao | corpo preenchido pelo arquiteto ao ver, depois de T-305 e T-306, que quatro OPs foram encerradas a partir de aberta; oportunidade, por que vale, custo, criterio de morte e busca de duplicata com controle positivo | 79bb307b5a3a |
| 3 | 2026-11-27 | planejador | RC-T-307 | reclassificacao | planejador aceita a OP-1018 para T-307 com a leitura C (aberta e aceita -> encerrada so pelo revisor-integrador, tres provas; sem_desfecho e recusada sem aresta; --papel exigido); nao e escalada ao dono (DEC-009 secao 4 derrubou o item 1 de escalada-ao-dono.md); decisao completa na secao Decisao | 6be1c0f7c4d0 |
| 4 | 2026-11-27 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/oportunidades.js — integrador-t307: node research/tarefas/T-307/outbox/codigo/medir-origem-encerrar.js . (repositorio real, pos-instalacao) -> aberta, aceita, em_tarefa ACEITA; sem_desfecho, recusada RECUSA; node test/run.js tests 558 pass 550 fail 0 skipped 8; artefato (oportunidades.js leitura C, T-307 concluida) produzido por executor-t307 | 9d910cfa391c |
