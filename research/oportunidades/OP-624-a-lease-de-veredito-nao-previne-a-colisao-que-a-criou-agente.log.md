---
id: research.historico.oportunidades-op-624-a-lease-de-veredito-nao-previne-a-colisao-que-a-criou-agente
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-624-a-lease-de-veredito-nao-previne-a-colisao-que-a-criou-agente.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — OP-624-a-lease-de-veredito-nao-previne-a-colisao-que-a-criou-agente.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | T-148, rodada de agente-3 em 2026-09-06T13:15:49Z | criacao | achado em T-148, rodada de agente-3 em 2026-09-06T13:15:49Z: a lease de veredito nao previne a colisao que a criou: agente-1 e agente-3 receberam a ordem de merito IDENTICA de T-148 no mesmo minuto, quem reservou nao e quem revisa, e a lease do reservante barra o fechamento do revisor real | 41d1e132f78c |
| 2 | 2026-09-06 | revisor-critico | T-148, agente-3 | correcao | corpo preenchido no ato da criacao: medicao da corrida de veredito em T-148 (tabela de instantes, sonda VERDICT_LEASE_REQUIRED, busca de duplicata contra OP-112/OP-227/OP-232); classe corrigida para residuo-de-conserto e titulo corrigido por errata (o slug dizia 'no mesmo minuto', e as duas ordens distam 11h20m) | e292bd5eba2f |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: canonica da lease de veredito no degrau e ator errados; absorve OP-685 | 36f5e97aa813 |
| 4 | 2026-09-25 | planejador | triagem por planejador-g1, rodada 2026-09-25 (OP-624/OP-777 e OP-775..783) | extensao | evidencia nova por planejador-g1; funde OP-777 (duplicata) na linha canonica: T-196, T-197, T-200, T-201 medidos por grep nos eventos, git show nas leases e grep nos RC | e4edd47142c8 |
| 5 | 2026-09-25 | planejador | triagem por planejador-g1, rodada 2026-09-25 (OP-624/OP-777 e OP-775..783) | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-208; sem esta marca a oportunidade voltaria a ser candidata | 2f5010905005 |
| 6 | 2026-09-25 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-208 chegou a 'concluida' sem resolver OP-624: T-208 concluida por agente-3: a copia de despertar.js na outbox cunha a lease de veredito em nome de quem abre em_revisao no par sequencial (teste falha no vivo, passa na copia), mas nao resolve a colisao: a copia nao foi instalada no vivo, a janela entre transitionTask e acquireLease segue aberta (RC-T-208, Z-085) e a abertura manual por tarefas.js segue sem marca (OP-788) | 3271ca30759c |
