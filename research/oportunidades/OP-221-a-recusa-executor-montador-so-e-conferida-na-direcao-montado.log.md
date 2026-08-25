---
id: research.historico.oportunidades-op-221-a-recusa-executor-montador-so-e-conferida-na-direcao-montado
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-221-a-recusa-executor-montador-so-e-conferida-na-direcao-montado.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-221-a-recusa-executor-montador-so-e-conferida-na-direcao-montado.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-050 (agente-3, ordem de montador-contexto recebida em 2026-08-20T01:02:27Z) | criacao | achado em T-050 (agente-3, ordem de montador-contexto recebida em 2026-08-20T01:02:27Z): a recusa executor != montador so e conferida na direcao montador -> executor: depois de bloqueada -> contexto_pendente o despertar serviu montador-contexto de T-050 ao ator que a executou, e exigirSeparacao retorna antes de conferir em contexto_pronto | 5b5c6e875ad7 |
| 2 | 2026-08-19 | montador-contexto | T-050 | correcao | corpo preenchido pelo montador-contexto (agente-3) na mesma rodada da criacao: oportunidade, por que vale, custo, criterio de morte e busca de duplicata, todos com os comandos que produziram as medicoes | e6f2d59b976d |
| 3 | 2026-08-20 | montador-contexto | T-045 (agente-3, ordem de montador-contexto em 2026-08-20T03:48:52Z) | correcao | segunda medicao do mesmo defeito, em tarefa distinta e na faixa contexto_pendente que a criacao nomeou sem medir: o despertar serviu montador-contexto de T-045 a agente-3, que e o ator_entrega gravado nos eventos 000005-000007 e no frontmatter da outbox, e a reserva GRAVOU o evento 000014 (contexto_pendente -> montando_contexto). Nao montei e nao transicionei; a separacao se manteve por conduta pela segunda vez. | 8720784ef30f |
| 4 | 2026-08-25 | arquiteto | OP-221 | correcao | A separacao inversa passou a recusar o executor anterior nas duas faixas de montagem e no fechamento de contexto_pronto, com regressao de reescopo completo. | b85e0e3c0d1a |
