---
id: research.historico.oportunidades-op-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-.md
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# Histórico — OP-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-23 | sistema | RC-T-174-r2 (agente-2, 2026-09-23) | criacao | achado em RC-T-174-r2 (agente-2, 2026-09-23): registrarPiloto de T-174 anexa linha a piloto.jsonl em todo despertar que seleciona a frente, inclusive sem --reservar: uma consulta sem reserva vira ronda servida e infla a contagem de DEC-008 item 3 que o arquivo existe para tornar exata | 8c9fa02630ae |
| 2 | 2026-09-23 | revisor-critico | RC-T-174-r2 | extensao | corpo preenchido pelo revisor-critico agente-2 com a medicao em copia (despertar sem --reservar grava piloto.jsonl; rodada repetida nao), custo, criterio de morte e busca de duplicata | 9ae6f588193e |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-201; sem esta marca a oportunidade voltaria a ser candidata | b05846948798 |
| 4 | 2026-09-25 | sub-agente-3-v | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-201/outbox/resultado.md — T-201 concluida: registrarPiloto passou a gravar so apos reserva bem-sucedida (anotarPiloto + gravarPilotoSeReservada); T-201 M1 (consulta sem --reservar) e M3 (reserva perdida) falhavam antes e passam no despertar.js vivo (node --test --test-name-pattern=T-201 frente-cientifica.test.js: 3/3). Residuos seguem em OP-781 (linha nao e ronda com evento) e OP-782 (vinculo Z-071 deixou de gravar). | f143ca68459b |
