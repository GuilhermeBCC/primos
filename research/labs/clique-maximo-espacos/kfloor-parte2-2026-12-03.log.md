---
id: research.historico.labs-clique-maximo-espacos-kfloor-parte2-2026-12-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Histórico — kfloor-parte2-2026-12-03.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03; páginas L-meta-115538 e program#meta_complexity de pequalnp.com lidas em 2026-12-03 | criacao | Guilherme pediu comparar a parte 2 do algoritmo com o K-FLOOR (L-meta-115538) do pequalnp.com e registrar. A nota mostra que os dois são opostos (parte 2 exata e polinomial refutaria o K-FLOOR), que a parte 1, a subida e a árvore sem corte são circuitos monótonos e por isso esbarram na cota de Razborov/Alon-Boppana (de memória, não lida), e propõe triar ideias da parte 2 por monotonia antes de medir. | f33ddfb84e93 |
| 2 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03 (leitura da OP-1056) | correcao | As §2, §3.2 e §3.4 citavam Razborov, Alon-Boppana e Berkowitz de memória. A leitura (literatura-monotono-fatias-2026-12-03) confirmou os dois enunciados com forma exata, e mostrou que a fatia canônica do clique é fácil por contagem de graus; a §4 dizia 'contar não basta' sem essa ressalva. Marcadores trocados para LIDO com fonte, faixa de s acrescentada, §3.4 e §4 ressalvadas, §6 e §7 atualizadas. | 3e450afca65b |
| 3 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03: teste a fatia central do clique no lab | extensao | A §3.4 dizia, só pela leitura, que a fatia canônica é fácil e a central difícil; o teste fatia-central-2026-12-03 mediu isso nas famílias do lab, e sem o ponteiro quem lê a §3.4 não acha a medida. | 2e206340b12f |
| 4 | 2026-12-04 | arquiteto | conferência com grep -n em algoritmo-em-construcao.md, 2026-12-04 | correcao | As citações de linha do algoritmo depois da l. 105 ficaram 7 linhas atrás quando o ponteiro para esta nota foi inserido lá em 2026-12-03; quem seguisse l. 146–148, 413–414, 293–380, 154, 150–152 e 427–430 cairia no trecho errado. Números atualizados e conferidos com sed -n. | 5a39484c3e6e |
