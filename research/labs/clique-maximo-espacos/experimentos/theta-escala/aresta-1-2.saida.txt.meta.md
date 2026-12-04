---
id: research.labs.clique-maximo-espacos.experimentos.theta-escala.aresta-1-2-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
alvo: research/labs/clique-maximo-espacos/experimentos/theta-escala/aresta-1-2.saida.txt
alvo_sha256: 4c94e26afd2a6517a9dc532fe8370e659cf4261e057f4d000db0e1a636fb6281
---

# Saída de theta-escala.js: aresta-1-2

Marco 1 de [[research/labs/clique-maximo-espacos/fronteira.md]], relatado em
[[research/labs/clique-maximo-espacos/theta-escala-2026-12-03.md]].

Gerador, da pasta `experimentos/`: `R=40 K=140 MUMIN=0.2 node theta-escala.js aresta 1 2 1500 > theta-escala/aresta-1-2.saida.txt`.
A última linha (`RESULTADO`) traz o teto certificado por Cholesky. As linhas `it` são o andamento da otimização, a
cada 25 iterações. O relógio depende da carga da máquina: duas medições rodaram em paralelo.
