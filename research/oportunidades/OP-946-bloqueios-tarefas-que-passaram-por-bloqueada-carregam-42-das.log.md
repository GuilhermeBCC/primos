---
id: research.historico.oportunidades-op-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das.md
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# Histórico — OP-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-26 | sistema | T-272 (revisao critica, critico-T272-s1) | criacao | achado em T-272 (revisao critica, critico-T272-s1): Bloqueios: tarefas que passaram por bloqueada carregam 42% das transicoes e 44% das rodadas (T-272) | 00f3b3a27854 |
| 2 | 2026-10-26 | revisor-critico | T-272 | extensao | corpo preenchido pelo revisor-critico critico-T272-s1: rodadas e horas em bloqueada medidas por mim (953 de 2161 rodadas nas tarefas com bloqueio; 246 rodadas tocam bloqueada), estratificacao por era, criterio de morte | 41e6868bcab4 |
| 3 | 2026-10-27 | revisor-critico | T-272 | correcao | numeros de rodadas/horas marcados nao-verificado: scripts do scratchpad nao versionados (sha256 no corpo), por AGENTS 2.4 | aa0796da59f3 |
| 4 | 2026-10-28 | planejador | planejador-OP946-s1 | extensao | triagem aberta -> aceita: criterio de morte reformulado para o escopo da tarefa (braco T>=200 ja satisfeito por medicao: 13 entradas < 20, viraria medida descritiva); exigencias de script versionado e codificacao pre-registrada na linha de custo; busca de duplicata feita com controle positivo (OP-564 parcial, nao duplicata); original do criterio preservado na Decisao | bcecd0e9ed9a |
| 5 | 2026-10-28 | planejador | planejar.js | reclassificacao | triada por planejador-OP946-s1; aceita pelo planejador e encaminhada para T-278; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 07ccb5ed2a13 |
| 6 | 2026-10-28 | integrador-T278-s1 | oportunidades.js sem-desfecho | reclassificacao | T-278 chegou a 'concluida' sem resolver OP-946: T-278 respondeu a pergunta de contagem (R05=42 com conserto nomeado, criterio de morte nao disparou, R1) mas nao mede custo/horas nem viabilidade (T-274 rejeitou a aresta em populacao vizinha); proximo passo esta em OP-960. | 3c62bc5293a0 |
