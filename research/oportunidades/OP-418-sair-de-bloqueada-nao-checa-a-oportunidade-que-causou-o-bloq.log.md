---
id: research.historico.oportunidades-op-418-sair-de-bloqueada-nao-checa-a-oportunidade-que-causou-o-bloq
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-418-sair-de-bloqueada-nao-checa-a-oportunidade-que-causou-o-bloq.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-418-sair-de-bloqueada-nao-checa-a-oportunidade-que-causou-o-bloq.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-074 (montagem, agente-1) | criacao | achado em T-074 (montagem, agente-1): sair de bloqueada nao checa a oportunidade que causou o bloqueio: T-074 voltou a fila com OP-372 aberta e o despertar a serviu de novo ao mesmo montador, que remediu o mesmo obstaculo 21h depois | 44fe2f0358fb |
| 2 | 2026-08-25 | montador-contexto | T-074 (montagem, agente-1) | correcao | corpo preenchido pelo montador: tabela dos 5 eventos de T-074, varredura de portao de saida de bloqueada em tarefas.js (zero linhas) contra PARECER_BLOQUEANTE_ABERTO em :825, e criterio de morte | bbacb3a7f1bf |
| 3 | 2026-08-25 | montador-contexto | T-074 (montagem, agente-1) | correcao | normalizacao de fim de linha CRLF -> LF para casar com o resto do repositorio; nenhum byte de conteudo mudou | a65352492fd9 |
| 4 | 2026-08-25 | arquiteto | OP-418 | correcao | encerrada com porta para oportunidade de bloqueio ainda aberta e escape explicito, rastreado por ator, motivo e campo no evento | 7f7202f86879 |
