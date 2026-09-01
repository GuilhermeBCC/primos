---
id: research.historico.zeladoria-z-027-createatomic-de-lease-js-86-88-publica-a-lease-em-duas-etapa
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-027-createatomic-de-lease-js-86-88-publica-a-lease-em-duas-etapa.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-027-createatomic-de-lease-js-86-88-publica-a-lease-em-duas-etapa.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-134 (ordem de revisor-critico, agente-1, 2026-09-01) | criacao | achado em T-134 (ordem de revisor-critico, agente-1, 2026-09-01): createAtomic de lease.js:86-88 publica a lease em duas etapas e deixa janela de 0 byte, e despertar.js:1111 so roteia LOCK_BUSY para a proxima tarefa: LEASE_CORRUPT serve a ordem do degrau de veredito que outro ator ja detem, medido em T-134 com a lease de agente-2 viva ate 2026-09-01T13:17:57Z | 60b4b975dde5 |
| 2 | 2026-09-01 | revisor-critico | T-134 (agente-1) | correcao | preenchida a medicao: reproducao determinista da janela de 0 byte de createAtomic e o roteamento de LEASE_CORRUPT em despertar.js:1111 | 79de19985dd2 |
| 3 | 2026-09-01 | revisor-critico | T-134 (agente-1) | correcao | reproducao embutida no corpo: o caminho de scratchpad era local da sessao e nao reproduzivel por terceiros | b28dd39cc9a8 |
| 4 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: createAtomic (lease.js) passou a publicar por temporario + linkSync: a janela de 0 byte entre openSync(wx) e writeFileSync deixou de existir, e a exclusao mutua continua vindo do EEXIST que acquireLease ja trata. despertar.js:1115 passou a rotear LEASE_CORRUPT como LOCK_BUSY, pulando a tarefa em vez de servir ordem com 'porque' mandando transicionar sobre lease ilegivel. Verificado: aquisicao le 419 bytes integros, segundo escritor recebe LOCK_BUSY, nenhum temporario residual, renew/release/reap intactos; npm test 246/246, preflight PASSOU. | b4ab685b478b |
