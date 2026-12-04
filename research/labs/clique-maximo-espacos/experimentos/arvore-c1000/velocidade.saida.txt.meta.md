---
id: research.labs.clique-maximo-espacos.experimentos.arvore-c1000.velocidade-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
alvo: research/labs/clique-maximo-espacos/experimentos/arvore-c1000/velocidade.saida.txt
alvo_sha256: f55ec8885c8a594dfd59588768b91746a01e110f6c388fa97944efcd3259c2b1
---

# Saída: velocidade do theta, denso contra esparso

Três execuções de `node arvore-c1000-velocidade.js 700` (pasta `experimentos/`), com a árvore parada. Relatada na
§3 de [[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]].

O λ depois de 60 iterações difere entre os caminhos porque o arredondamento muda a trajetória do otimizador. O certificado
não depende disso: ele é a Cholesky densa.
