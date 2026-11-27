---
id: research.labs.clique-maximo-espacos.experimentos.c85.contador-triangulo-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
alvo: research/labs/clique-maximo-espacos/experimentos/c85/contador-triangulo.saida.txt
alvo_sha256: 9b7073d0bea172e2d7fd57d326ed3f3f75f40c6f78e5661d84d0b81adf44b5e0
---

# §85: contador da regra de triângulo

Pedido do Guilherme em chat (2026-11-26): *"finalize o que ficou em aberto"*. O revisor apontou que o contador da
M237 não estava guardado em arquivo.

Gerador: da pasta `experimentos/`, para cada item `J:4:30:0.7`, `G(70`, `G(100` e `P:6:40:0.7:11`:
`ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1 SO_ESC=1 LIMITE=10800000 NIVEL_DESCE=3 node conta-consultas.js <item>`.
Da saída ficam só a linha FINAL, o contador e as consultas. Nos 5 grafos, o contador diz que a regra testou 0 arestas e
matou 0.
