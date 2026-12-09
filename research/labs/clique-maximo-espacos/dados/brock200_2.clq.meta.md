---
id: research.labs.clique-maximo-espacos.dados.brock200-2-clq
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
alvo: research/labs/clique-maximo-espacos/dados/brock200_2.clq
alvo_sha256: 75658ed5e1c683344ef78a8b65f4bb354704bf2ddd5163df60e4b37f6b1e6adb
fonte_url: https://mat.tepper.cmu.edu/COLOR04/INSTANCES/brock200_2.clq
---

# brock200_2, instância DIMACS de clique máximo

Baixada em 2026-12-09 com autorização do Guilherme em chat ("Sim, baixar"), para testar a leitura do clique máximo de
cada vértice em [[research/labs/clique-maximo-espacos/clique-do-vertice-2026-12-07.md]] (§11).

**Fonte.** A página de instâncias da COLOR04 (CMU), `https://mat.tepper.cmu.edu/COLOR04/clq.html`, a mesma do C1000.9
([[research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md]]). O arquivo é texto, no formato DIMACS. Pelo
cabeçalho: gerador de Brockington e Culberson, densidade 0,5, semente 20, clique de 12 vértices escondido ("Depth 1 Hiding"); o cabeçalho lista os 12 vértices. O download foi feito primeiro numa pasta isolada do scratchpad e copiado para cá depois da
conferência.

**Conferência** (`confere-clq.js` no scratchpad desta sessão, que lê o arquivo e conta, 2026-12-09):

- `n=200 m_declarado=9876 arestas_unicas=9876 duplicadas=0 fora_de_faixa=0 lacos=0 grau_min=78 grau_max=114 densidade=0.4963`;
- ω = 12, pelo próprio cabeçalho (clique escondido); a medida da §11 da nota confere.

**Uso.** Somente leitura. O sha256 acima confere a cópia.
