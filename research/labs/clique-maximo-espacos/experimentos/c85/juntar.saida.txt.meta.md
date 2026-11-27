---
id: research.labs.clique-maximo-espacos.experimentos.c85.juntar-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
alvo: research/labs/clique-maximo-espacos/experimentos/c85/juntar.saida.txt
alvo_sha256: a7801b1f8ac732ee872ce40898ec76b7f9290507b4522937657314ba35622a2a
---

# §85: descida com regra de aresta e de triângulo, nos 27 que a struction não certifica

Pedido do Guilherme em chat (2026-11-26): *"finalize o que ficou em aberto"*. É a parte (a) de `OP-996`.

Gerador: `node c85/juntar.js`, da pasta `experimentos/`. Lê as saídas `c85/n<nível>_<item>.txt` de `sh c85/rodar.sh 6`
(níveis 2 e 3) e do controle no nível 1 (`NIVEL_DESCE=1`, quatro grafos), e junta as consultas da descida com as da
struction (`krpan-povh/struction-contada.saida.txt`).
- Uma linha por nível: o pior caso de "struction, senão descida" nos 27, e os grafos em que o nível difere do nível 1.
- A última linha compara os níveis 2 e 3.
