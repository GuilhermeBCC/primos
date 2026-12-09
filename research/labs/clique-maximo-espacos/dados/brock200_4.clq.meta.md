---
id: research.labs.clique-maximo-espacos.dados.brock200-4-clq
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
alvo: research/labs/clique-maximo-espacos/dados/brock200_4.clq
alvo_sha256: f49efff265666a41f4aec01182a31f7f0dac08c94a7899a41eace98985ead312
fonte_url: https://mat.tepper.cmu.edu/COLOR04/INSTANCES/brock200_4.clq
---

# brock200_4, instância DIMACS de clique máximo

Baixada em 2026-12-09 com autorização do Guilherme em chat ("Sim, baixar"), para testar a leitura do clique máximo de
cada vértice em [[research/labs/clique-maximo-espacos/clique-do-vertice-2026-12-07.md]] (§11).

**Fonte.** A página de instâncias da COLOR04 (CMU), `https://mat.tepper.cmu.edu/COLOR04/clq.html`, a mesma do C1000.9
([[research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md]]). O arquivo é texto, no formato DIMACS. Pelo
cabeçalho: gerador de Brockington e Culberson, densidade 0,65, semente 16, clique de 17 vértices escondido ("Depth 0 Hiding"); o cabeçalho lista os 17 vértices. O download foi feito primeiro numa pasta isolada do scratchpad e copiado para cá depois da
conferência.

**Conferência** (`confere-clq.js` no scratchpad desta sessão, que lê o arquivo e conta, 2026-12-09):

- `n=200 m_declarado=13089 arestas_unicas=13089 duplicadas=0 fora_de_faixa=0 lacos=0 grau_min=112 grau_max=147 densidade=0.6577`;
- ω = 17, pelo próprio cabeçalho (clique escondido); a medida da §11 da nota confere.

**Uso.** Somente leitura. O sha256 acima confere a cópia.
