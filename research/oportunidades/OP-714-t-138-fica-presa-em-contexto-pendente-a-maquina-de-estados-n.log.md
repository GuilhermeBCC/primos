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
