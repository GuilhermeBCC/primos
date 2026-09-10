---
id: research.historico.oportunidades-op-714-t-138-fica-presa-em-contexto-pendente-a-maquina-de-estados-n
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-714-t-138-fica-presa-em-contexto-pendente-a-maquina-de-estados-n.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-714-t-138-fica-presa-em-contexto-pendente-a-maquina-de-estados-n.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | T-181 | criacao | achado em T-181: T-138 fica presa em contexto_pendente: a maquina de estados nao tem aresta contexto_pendente -> cancelada, e a rota de desvio pela montagem e recusada por SEPARACAO_VIOLADA a quem julgou a tarefa | 503a1b69060d |
| 2 | 2026-09-10 | agente-cientifico | T-181 | correcao | corpo preenchido por agente-2 em T-181: recusa verbatim de SEPARACAO_VIOLADA na rota de T-138 ate cancelada, e a falta da aresta contexto_pendente -> cancelada | 8c9aebd06cc3 |
| 3 | 2026-09-10 | planejador | ordem direta do dono 2026-09-10, triagem por agente-3 | reclassificacao | triada por agente-3; aceita pelo planejador e encaminhada para T-183 com a saida (b), contexto_pendente em BLOQUEAVEIS, e nao a aresta direta contexto_pendente -> cancelada que a OP propunha, porque cancelada nao esta em EXIGEM_ATOR e abriria cancelamento sem ator num estado alcancavel depois de julgamento; (c) recusada; criterio de morte reescrito sobre tarefa sintetica porque T-138 e terminal; quorum de nivel 3 declarado porque tarefas.js esta em ARQUIVOS_ANCORADOS; linhagem declarada, agente-3 bloqueou T-138 no evento 9; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | fc1609b7d3b1 |
| 4 | 2026-09-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/tarefas.js:119 (BLOQUEAVEIS inclui contexto_pendente, commit 935f559b) + research/testes/operacao.test.js:3354 (teste OP-714) — resolvida por T-183, concluida por sub-auditoria-integrador. O enunciado era que quem julgou a tarefa nao tinha saida de contexto_pendente. Agora NEXT.contexto_pendente = montando_contexto,bloqueada, e o teste OP-714 mostra o julgador saindo por bloqueada com --oportunidade e cancelada direta ainda recusada: falha antes (INVALID_TRANSITION, T-183/outbox/tabelas/teste-op714-antes.txt) e passa depois (rerodado: pass 1, fail 0). A aresta direta contexto_pendente -> cancelada que a OP propunha NAO entrou, por decisao do planejador registrada na Decisao desta OP (saida b); o criterio de morte original citava T-138, que ja esta cancelada (13 eventos). A questao de identidade (bloquear e cancelar sem --ator) segue em OP-721. | d08e86646075 |
