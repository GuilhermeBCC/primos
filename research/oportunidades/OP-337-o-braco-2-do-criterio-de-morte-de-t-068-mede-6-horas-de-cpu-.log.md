---
id: research.historico.oportunidades-op-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | T-068 (agente-2, montador-contexto) | criacao | achado em T-068 (agente-2, montador-contexto): o braco 2 do criterio de morte de T-068 mede '6 horas de CPU' e a unica alavanca medida para caber no orcamento (paralelismo por linha de Pascal, ate 12x, RES-T-067 10.3) empurra a metrica para cima enquanto divide o tempo de parede: as duas leituras dao vereditos opostos perto de 5 h de trabalho serial | e1c3639978db |
| 2 | 2026-08-21 | montador-contexto | T-068 (agente-2, montador-contexto) | extensao | corpo preenchido pelo montador de T-068 no mesmo ato do registro: a tabela de vereditos opostos por faixa de trabalho serial e a leitura das ancoras de RES-T-065 e RES-T-067 so existem no ato da montagem; inclui a mitigacao aplicada no bundle (pre-registro da leitura, dois relogios no progresso.csv) e busca de duplicata sobre OP-104, OP-132, OP-190, OP-193, OP-250, OP-254, OP-258 e OP-292 | cbb8af2f3550 |
| 3 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | adicionada regra em research/governanca/papeis/planejador.md item 5: criterio de morte sobre tempo deve nomear a unidade (parede de um processo vs CPU somada sobre processos), com o proprio caso de T-068 como exemplo; T-068 nao foi reescrita (bundle ja congelado, mitigacao propria cobre a rodada), a norma vale para as proximas | 8fbef3165290 |
| 4 | 2026-09-01 | planejador | OP-337, conserto real em 2026-08-31, historico completado em 2026-09-01 | correcao | conserto real aplicado, ver secao Decisao do proprio arquivo para detalhe -- registro de historico que faltou por watchdog do agente ter parado a rodada | 77f69f0b74a8 |
