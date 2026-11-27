---
id: research.historico.oportunidades-op-1011-test-brain-file-backend-test-js-exige-graph-claims-registry-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1011-test-brain-file-backend-test-js-exige-graph-claims-registry-.md
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# Histórico — OP-1011-test-brain-file-backend-test-js-exige-graph-claims-registry-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-26 | sistema | T-301; integrador-t301 | criacao | achado em T-301; integrador-t301: test/brain-file-backend.test.js exige graph.claims == REGISTRY.claims e reprova no primeiro claim nativo (C-113 desfeito por isso) | 4e54efd474c0 |
| 2 | 2026-11-26 | revisor-integrador | T-301; integrador-t301 | extensao | corpo preenchido com a medicao: C-113 criado da 81 claims e npm test fail 1 de 530 (81 contra 80); desfeito, 80 claims, pass 522 fail 0, preflight verde | 8651304d26ba |
| 3 | 2026-11-26 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-302/eventos/000009-tarefa-transicao.md — integrador-t302: node research/tarefas/T-302/outbox/codigo/ensaio-brain-file-backend.js (copia fora do repo, diff T-302 aplicado) -> caso 2 com dossie nativo ficticio sem legado_id: teste NOVO exit 0 pass 7 fail 0, teste ORIGINAL exit 1 pass 6 fail 1; 'Resumo dos casos: 6 de 6 conferem'; no repo real com o diff instalado: npm run research:preflight PASSOU e npm test pass 522 fail 0; criterio de morte da OP (teste ja aceitar so_research) nao se verificou, pois o original reprovou; artefato produzido por executor-t302 (T-302 concluida, evento 9 por integrador-t302). Faltou so recriar C-113, ato separado do integrador de T-301 | aca7fdef7845 |
