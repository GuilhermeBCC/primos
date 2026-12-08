---
id: research.historico.labs-clique-maximo-espacos-emparelhamento-remocao-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/emparelhamento-remocao-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — emparelhamento-remocao-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | ordem do dono em chat, 2026-12-07 | criacao | pedido do Guilherme em chat (2026-12-07): cruzar emparelhamentos de K_n com a remocao de arestas, pelo indice do clique; registra P0-P4 de experimentos/emparelhamento-remocao.js n=7: interferencia de duas remocoes espelhada (cliques: incidentes interferem mais; emparelhamentos: incidentes nao interferem), indices mortos por aresta (so e=0 contiguo), ordem invertida entre emparelhamento e estrela, omega = n - tau(F) exaustivo | e676c7aa0079 |
| 2 | 2026-12-07 | arquiteto | ordem do dono em chat, 2026-12-07 | correcao | parecer adversarial em chat (subagente revisor, 2026-12-07): sem erro numerico, mas leituras acima da evidencia; corrige §3 (bloco contiguo e da aresta (1,2), nao do vertice 1; extrapolacao vira hipotese), §4.1 (nao e inversao, e a §2 aplicada), §2 (termo cruzado no lugar de espelho), declara teto n<=7 do script; fecha a §6 com o P5 novo do script: o par (a_k,m_k) nao separa as 156 classes de F em n=6 (138 perfis, 18 colisoes, menor \|F\|=4) | afa5ec1bff4f |
