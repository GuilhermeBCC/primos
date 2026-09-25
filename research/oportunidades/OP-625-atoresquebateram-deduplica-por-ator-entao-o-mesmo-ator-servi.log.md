---
id: research.historico.oportunidades-op-625-atoresquebateram-deduplica-por-ator-entao-o-mesmo-ator-servi
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-625-atoresquebateram-deduplica-por-ator-entao-o-mesmo-ator-servi.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — OP-625-atoresquebateram-deduplica-por-ator-entao-o-mesmo-ator-servi.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | T-148, rodada de agente-3 em 2026-09-06T13:48Z | criacao | achado em T-148, rodada de agente-3 em 2026-09-06T13:48Z: atoresQueBateram deduplica por ator, entao o mesmo ator servido N vezes na mesma visita nunca alcanca ATORES_ANTES_DE_ESCALAR=2: agente-3 recebeu a MESMA ordem de merito de T-148 duas vezes, recusou a primeira, e tentativas_sem_progresso nao apareceu em nenhuma das duas | a959d4d084af |
| 2 | 2026-09-06 | revisor-critico | T-148, rodada de agente-3 | correcao | o esqueleto criado por oportunidades.js criar tinha as cinco secoes vazias; preenchi Oportunidade, Por que vale, Custo, Criterio de morte e Busca de duplicata com a medicao de T-148 (duas linhas identicas em tentativas.jsonl, bateram.size=1, ATORES_ANTES_DE_ESCALAR=2) e conferi no disco o estado das cinco OPs citadas | f1f77dc65155 |
| 3 | 2026-09-15 | arquiteto | OP-625 | extensao | A telemetria agora conta ocorrencias do mesmo ator sem escalar tarefa elegivel. Documentar regressao, censo pelo proxy atual e a metade ainda aberta de recusa voluntaria; nao confundir repeticao com ociosidade ou corrigir implicitamente a fronteira da OP-667. | 23b9e71d2dbe |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: contador de escalada deduplica por ator; medir e coordenar com OP-667 | c257734956f0 |
| 5 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; recusada: a condicao de morte que a propria OP declara foi atingida em 31a9b3fc (tentativas_sem_progresso conta linhas da visita), com teste em operacao.test.js | 89b9b88a0d66 |
