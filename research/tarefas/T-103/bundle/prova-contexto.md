---
id: bundle:ecd1c4c2-aba7-4fdf-a83c-e6d34c8caacf:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ecd1c4c2-aba7-4fdf-a83c-e6d34c8caacf
tarefa_sha256: d95b36d6ce341e141f76bcf447705873d1e7cfe06093993db7daef448dd0efed
manifesto_propriedade_sha256: 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce
contexto_sha256: 3a0b384a18af1fc538d81145467746456221b11159300cb297f4261bf50c1244
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| OP-357 | research/oportunidades/OP-357-patch-de-ator-aceita-flag-sem-valor-como-identidade-true.md | research | b7a1c2eaafbc29ff03cfd49f6688e3a1c1ab5a43d5a8d22f4ff86cf43e8c6870 | 1762 |
| RC-T-103 | research/revisoes/RC-T-103-flag-ator-sem-valor-vira-identidade-true-e-atravessa-o-patch.md | research | b3d21322c2f25e47171a832fa8809af3a78eef30edf924ff87273aa437d91801 | 5062 |
| T-103.proposta-patch | research/tarefas/T-103/outbox/proposta-patch.md | research | c7ae67272f1c85f6abdcc5e45b0bd028fa078fa3124f18df632f262061b27dde | 2056 |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | research | 9507926805585430ac8566c2db888eea7e6e0e3995bc1fb388910bad124a94fd | 11685 |
| research.testes.operacao | research/testes/operacao.test.js | research | 97977386848266ca7b9a099c4b5b21f535eb989d286dd77b63f47ad83f1de215 | 119494 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | 7484 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/oportunidades/OP-108-revisao-critica-js-nao-registra-ator.md | OP-357 e RC-T-103 ja isolam o unico residuo autorizado; reabrir o defeito amplo expandiria o escopo |
| research/tarefas/T-103/outbox/resultado.md | outbox viva a preservar e editar, nao fonte congelada |
| research/tarefas/T-103/outbox/teste-regressao.md | outbox viva a preservar e editar, nao fonte congelada |
| legacy/ | nenhuma fonte legada e necessaria para este conserto de plataforma |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

Total de bytes de origem: 153663. Limite: 1000000.
