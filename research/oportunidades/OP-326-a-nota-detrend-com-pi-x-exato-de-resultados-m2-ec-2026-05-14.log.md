---
id: research.historico.oportunidades-op-326-a-nota-detrend-com-pi-x-exato-de-resultados-m2-ec-2026-05-14
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-326-a-nota-detrend-com-pi-x-exato-de-resultados-m2-ec-2026-05-14.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-326-a-nota-detrend-com-pi-x-exato-de-resultados-m2-ec-2026-05-14.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | T-088 (proposta 3 do executor agente-3, confirmada por agente-1) | criacao | achado em T-088 (proposta 3 do executor agente-3, confirmada por agente-1): a nota 'Detrend com pi(X) exato' de resultados_m2_ec_2026-05-14.md:9 nao discrimina os dois runs, porque os dois fontes usam contagem exata de primos | ee6449144078 |
| 2 | 2026-08-21 | revisor-critico | T-088 (rodada de agente-1, 2026-08-21) | extensao | corpo preenchido pelo revisor que admitiu a proposta 3 de T-088: os dois fontes congelados usam contagem exata de primos (m2_ec_fast.cpp L145/L225 guarda pi_x; m2_ec_detrended.cpp L141-143 acumula mu por primo, igual a mu*pi(p_i)), logo o qualificador da linha :9 nao discrimina os dois runs | 09e0ccb60652 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 910330229e4d |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | conferido que o defeito e real e que a errata pedida ja existe no corpus: research/tarefas/T-088/outbox/resultado.md secao 6.4 documenta desde 2026-08-21 (mesma tarefa que originou este achado) que os dois fontes usam contagem exata de primos e que o qualificador nao discrimina os runs; nada a escrever de novo | 3b7414a85f1a |
| 5 | 2026-09-01 | planejador | OP-326, conserto real em 2026-08-31, historico completado em 2026-09-01 | correcao | conserto real aplicado, ver secao Decisao do proprio arquivo para detalhe -- registro de historico que faltou por watchdog do agente ter parado a rodada | 6e84726e3a4d |
