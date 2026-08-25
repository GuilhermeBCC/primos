---
id: research.historico.oportunidades-op-241-a-excecao-de-separacao-do-executor-so-cobre-a-reentrada-por-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-241-a-excecao-de-separacao-do-executor-so-cobre-a-reentrada-por-.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-241-a-excecao-de-separacao-do-executor-so-cobre-a-reentrada-por-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-046 (agente-3, despertar --reservar recusado em 2026-08-20T05:48Z) | criacao | achado em T-046 (agente-3, despertar --reservar recusado em 2026-08-20T05:48Z): a excecao de separacao do executor so cobre a reentrada por devolvida: depois de bloqueada -> contexto_pendente -> contexto_pronto a guarda de julgamento barra o proprio executor em contexto_pronto -> reivindicada, e o despertar serve a ordem mesmo assim | ab4b19abf0cd |
| 2 | 2026-08-20 | agente-cientifico | agente-3, rodada de 2026-08-20 | correcao | corpo preenchido com a medicao de T-046: despertar oferece contexto_pronto->reivindicada a agente-3 e --reservar recusa com SEPARACAO_VIOLADA | 4699b084c0fb |
| 3 | 2026-08-25 | arquiteto | OP-241 | correcao | A refatoracao da separacao passou a barrar apenas montador e julgadores na reentrada; a regressao prova que o executor original continua servido e atravessa contexto_pronto para reivindicada. | 8cdb3cf26184 |
