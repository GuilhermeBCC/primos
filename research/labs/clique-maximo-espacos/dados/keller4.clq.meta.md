---
id: research.labs.clique-maximo-espacos.dados.keller4-clq
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
alvo: research/labs/clique-maximo-espacos/dados/keller4.clq
alvo_sha256: 9b8e4e71b3057b625ab00e748128f916ce8301bb05acc4163a9152a863feecda
fonte_url: https://mat.tepper.cmu.edu/COLOR04/INSTANCES/keller4.clq
---

# keller4, instância DIMACS de clique máximo

Baixada em 2026-12-09 com autorização do Guilherme em chat ("Sim, baixar"), para testar a leitura do clique máximo de
cada vértice em [[research/labs/clique-maximo-espacos/clique-do-vertice-2026-12-07.md]] (§11).

**Fonte.** A página de instâncias da COLOR04 (CMU), `https://mat.tepper.cmu.edu/COLOR04/clq.html`, a mesma do C1000.9
([[research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md]]). O arquivo é texto, no formato DIMACS. Pelo
cabeçalho: grafo de Keller de dimensão 4 (fonte no cabeçalho: P. Shor; referências Lagarias–Shor 1992 e Corrádi–Szabó 1990). O download foi feito primeiro numa pasta isolada do scratchpad e copiado para cá depois da
conferência.

**Conferência** (`confere-clq.js` no scratchpad desta sessão, que lê o arquivo e conta, 2026-12-09):

- `n=171 m_declarado=9435 arestas_unicas=9435 duplicadas=0 fora_de_faixa=0 lacos=0 grau_min=102 grau_max=124 densidade=0.6491`;
- ω = 11, pelo cabeçalho ("Largest Clique: 11"); a medida da §11 da nota confere.

**Uso.** Somente leitura. O sha256 acima confere a cópia.
