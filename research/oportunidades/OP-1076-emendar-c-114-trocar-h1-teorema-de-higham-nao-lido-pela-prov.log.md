---
id: research.historico.oportunidades-op-1076-emendar-c-114-trocar-h1-teorema-de-higham-nao-lido-pela-prov
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1076-emendar-c-114-trocar-h1-teorema-de-higham-nao-lido-pela-prov.md
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# Histórico — OP-1076-emendar-c-114-trocar-h1-teorema-de-higham-nao-lido-pela-prov.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-08 | sistema | T-324 (concluida, RC-T-324 maior nao bloqueante) e pedido do Guilherme em chat 2026-12-07 'Sim, fechar H1' | criacao | achado em T-324 (concluida, RC-T-324 maior nao bloqueante) e pedido do Guilherme em chat 2026-12-07 'Sim, fechar H1': Emendar C-114: trocar H1 (teorema de Higham nao lido) pela prova propria da rota IEEE verificada em T-324, com rascunho R3 de evidencia.md, e fechar a ponte entre o true do TSV real e choleskyOk neste ambiente (RC-T-324 achado 1) | d8503d1c987d |
| 2 | 2026-12-08 | arquiteto | T-324 | extensao | Preenche o corpo da OP-1076 (oportunidade, valor, custo, criterio de morte, busca de duplicata) logo apos a criacao, para a triagem do planejador. | cd5c3905ceca |
| 3 | 2026-12-08 | planejador | oportunidades.js aceitar | reclassificacao | Sete perguntas: (1) criterio de morte revisado: a clausula folga/B<1 ja esta medida por RC-T-324 (1,5e4 e 1,4e4) e nao tem poder de falseamento, so a reexecucao em nos reais tem; (2) ha criterio de morte; (3) rodada-alvo115.tsv e experimentos/arvore-c1000-reexecutar.js existem; (4) nao e duplicata de OP-1066/T-324 (esses conferiram a prova, nao emendam C-114); (5) conserto nomeado: emenda de H1 por (E) mais proveniencia do true; (6) cabe num ciclo com amostra fixa; (7) delta: fronteira.md s.4 marco 2, omega(C1000.9)<=114 sem H1 nao lida. | cf541f25dfb9 |
| 4 | 2026-12-08 | planejador | tarefas.js create | reclassificacao | triada por sub-plan-t; aceita pelo planejador e encaminhada para T-325; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 6d5485b09419 |
