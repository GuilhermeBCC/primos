---
id: research.historico.revisoes-rc-t-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.md
criado_em: 2026-09-15T12:56:13-03:00
atualizado_em: 2026-09-15T12:56:13-03:00
---

# Histórico — RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15T12:56:13-03:00 | revisor-critico | revisao de merito, faixa em_revisao | criacao | parecer RC-T-155 criado para T-155 por agente-3 | ff1843f13465 |
| 2 | 2026-09-15 | revisor-critico | revisao de merito de T-155 | extensao | preenchido o parecer (contrato e execucao, achados, explicacao rival, o que nao caiu, oportunidades) apos revisao-critica.js criar deixar so o cabecalho | 5803f86162e9 |
| 3 | 2026-10-05T23:36:19-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | o achado caiu com a reentrega de 2026-10-06 (agente-4): deduplicarChunks em outbox/codigo/indexar-corpus.js e medir-dedup-t155.js (declaracao sha256 8bab1225, identica nas duas) escolhe o unico sobrevivente entre os lados autoritativos decididos, nao restantes[0]. Reproduzido por agente-3 em git_head a0234de6 (31316 chunks brutos): node outbox/codigo/instrumentar-sobrevivente-t155.js com as copias congeladas do bundle da 17 grupos com sobrevivente alheio; com a variante A da 0; checagem independente (scratchpad agente-3-T-155/refutar.js, sobreviventes reais por digest contra lados autoritativos de TODAS as entidades com par) da 0 digests com sobrevivente alheio no ledger real; PSQ-PREPRINT-SCHOOF-M2 sobrevive em fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md. Retificacao do proprio parecer: 279 era a contagem da condicao (grupo com decisao e mais de um restante), nao de sobrevivente alheio; divergencias medidas antes do conserto 264 grupos/572 decisoes, das quais so 17 grupos com sobrevivente alheio; as demais sao conflito entre entidades, inevitavel com um sobrevivente por digest (soma(mantidos distintos-1)=555 reproduzido). Defeito NOVO e distinto no mesmo caminho do criterio 2 vai em parecer proprio. | 6372d124dcf7 |
