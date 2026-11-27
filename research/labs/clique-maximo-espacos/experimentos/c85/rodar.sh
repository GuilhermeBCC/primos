# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.c85.rodar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-26
# atualizado_em: 2026-11-26
# §85 (OP-996 parte a): a descida da §75 com NIVEL_DESCE = 2 (regra de aresta, d = 0) e 3 (mais triângulo, d = 1), nos
# 27 grafos da §79 que a struction da §81 não certifica (itens em itens.txt; "G(100" pega os dois G(100,·)). Uma saída
# por nível e item em c85/n<nivel>_<item>.txt. Uso, da pasta experimentos/: sh c85/rodar.sh <paralelo>
# LIMITE=10800000 ms (3 h por grafo) é escolha do agente [juizo]: o triplo da hora da §79, porque o nível 3 custa mais.
P="${1:-6}"
for N in 2 3; do while read -r I; do echo "$N|$I"; done < c85/itens.txt; done | xargs -P "$P" -I{} sh -c '
  N="${1%%|*}"; I="${1#*|}"; F="c85/n${N}_$(echo "$I" | tr -c "A-Za-z0-9.=-" "_").txt"
  ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1 SO_ESC=1 LIMITE=10800000 NIVEL_DESCE=$N node conta-consultas.js "$I" > "$F" 2>&1' _ {}
