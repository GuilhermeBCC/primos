---
id: research.historico.oportunidades-op-665-research-preflight-vermelho-por-tipo-mudanca-anexo-na-entrad
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-665-research-preflight-vermelho-por-tipo-mudanca-anexo-na-entrad.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-665-research-preflight-vermelho-por-tipo-mudanca-anexo-na-entrad.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-170, rodada de conformidade de agente-3 em 2026-09-07T18:53-03:00 | criacao | achado em T-170, rodada de conformidade de agente-3 em 2026-09-07T18:53-03:00: research:preflight vermelho por tipo_mudanca 'anexo' na entrada 4 de RC-T-170...log.md: nao esta em HISTORY_CHANGE_TYPES (validar.js:248-250, que aceita criacao\|correcao\|extensao\|reclassificacao\|retratacao\|consolidacao\|migracao\|remocao), e o registro operacional de um parecer nao tem tipo proprio | 0456ab39d45d |
| 2 | 2026-09-07 | revisor-integrador | T-170 | extensao | corpo preenchido por agente-3 na rodada de conformidade de T-170: medicao do preflight com hora, as duas saidas de conserto (corrigir a linha vs admitir o tipo no schema), criterio de morte em tres gatilhos e busca de duplicata declarada | 883e1060f608 |
| 3 | 2026-09-07 | revisor-integrador | T-170 | correcao | agente-3 registra que a instancia caiu durante a propria rodada: agente-1 trocou anexo por extensao na entrada 4 do log de RC-T-170 e o preflight voltou a 1 erro (so o C-020 preexistente). O que sobra e a pergunta de schema, que e do dono; nao encerrei a oportunidade porque encerrar e ato de outro papel | 1f027ee35152 |
| 4 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/governanca/protocolos/historico-de-arquivo.md; research/revisoes/RC-T-170-a-conferencia-do-inventario-variou-a-grafia-mas-nao-a-raiz-e.log.md — A instancia foi corrigida pelo autor em 2026-09-07: Get-Content do log de RC-T-170 confirma extensao na entrada 4. A pergunta restante fica resolvida pela clarificacao do protocolo secao 4: acrescentar registro operacional e extensao, e motivo distingue os atos; nao e necessario criar anexo. Nao foi escolhido o ramo de adicionar tipo ao schema. Nenhuma afirmacao do parecer nem entrada antiga de seu historico foi editada nesta rodada. | 0f5e89bb775c |
| 5 | 2026-09-14 | arquiteto | OP-705 | correcao | Reaberta porque o encerramento usou clarificacao normativa sem revisao independente; retirada da norma e conservada como proposta. Corrigir contagem e estado para nao afirmar resolucao inexistente. | 18d3260c39c1 |
| 6 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: premissa nao reproduz: preflight de 2026-09-23 nao acusa tipo_mudanca; etiqueta anexo sumiu do log de RC-T-170 | 9d72ac52b281 |
