---
id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.comparar-70-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: código de Aljaž Krpan e Janez Povh (arXiv:2607.11726), rodado aqui
fonte_url: https://github.com/Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules
fonte_data: 2026-11-24
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/labs/clique-maximo-espacos/experimentos/krpan-povh/comparar-70.saida.txt
alvo_sha256: 0ecc56c55ec877ddfdf36379fa4d52a04b6e4101e6907e9307508d3aa62cfdc3
---

# Comparação da saída de Krpan-Povh com a tabela da §79

Pedido do Guilherme em chat (2026-11-24): *"Sim, rodar nos 70"*.

Gerador: `node comparar-70.js rodar-70.saida.txt ../../claims-certas-2026-11-03.md`. Casa cada grafo da tabela da §79 com a linha de `rodar-70.saida.txt` pelo nome que o DUMP grava. Os 70 casaram. Última linha: `certificados: tc 9, tc_struc 56, por algum dos dois 56 | ω diferente do lab: 0 | clique falso: 0`.
