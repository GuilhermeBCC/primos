---
id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.struction-contada-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/labs/clique-maximo-espacos/experimentos/krpan-povh/struction-contada.saida.txt
alvo_sha256: ce6264fd6340e98d2dd1c9afbeb12e58e69308ce2d3fdde8053b8399159e31ef
---

# Structions contadas por consultas nos 70 grafos da §79

Pedido do Guilherme em chat (2026-11-24): *"Sim, contar"*.

Gerador: `node struction-contada.js <pasta_json>`, com os 70 JSON gravados por `DUMP` de `../corrida-final.js` (os mesmos de `rodar-70.saida.txt`). É a fase inicial de structions do `tc_struc` de Krpan-Povh (arXiv:2607.11726), reescrita aqui em JS, com cada leitura de par contada como na §74. Uma linha por grafo: n e m iniciais, structions aplicadas, n e m finais, ω certificado (quando termina com m = 0), consultas, ms e nome. Levou perto de 9 s nos 70 (`time`).
