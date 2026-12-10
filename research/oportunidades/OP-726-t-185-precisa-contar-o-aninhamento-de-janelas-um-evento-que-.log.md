---
id: research.historico.oportunidades-op-726-t-185-precisa-contar-o-aninhamento-de-janelas-um-evento-que-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-726-t-185-precisa-contar-o-aninhamento-de-janelas-um-evento-que-.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-726-t-185-precisa-contar-o-aninhamento-de-janelas-um-evento-que-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | RC-T-125 (revisor-critico agente-1) | criacao | achado em RC-T-125 (revisor-critico agente-1): T-185 precisa contar o aninhamento de janelas: um evento que entra em n(0,5d, t) entra em todo n(W', t) com W' >= 0,5d, e em G3 o instante 25 que vira S22 (W=0,5d) e tambem um dos tres 9 centrais de G3:1 | ba10afdade4c |
| 2 | 2026-09-10 | revisor-critico | RC-T-125 | extensao | corpo preenchido por agente-1: aninhamento em W de vazaoAsOf e o caso S22/G3:1d no instante 25, medido com o instrumento de T-123 | 0c83a665db11 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: aninhamento de janelas e assunto do julgamento de T-185 em curso | 1684daf02084 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-185/outbox/resultado.md — revisor-integrador-enc-1210-C: awk -F, 'NR>1 && $11==1' research/tarefas/T-185/outbox/tabelas/remocoes.csv \| wc -l -> 207 remocoes mudam n em mais de um W da mesma grade no mesmo instante, e awk com $11==1 e ($12!=""\|\|$13!="") -> 113 (de 115 inversoes); medicao.txt sec. 5 diz 'NAO DISPARA'. Criterio de morte da OP (nenhuma remocao assim) nao disparou: o aninhamento se realiza no replay de T-185. Artefato produzido por agente-1 (T-185, concluida); encerrador distinto. | a015ca74ff83 |
