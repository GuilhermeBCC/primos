---
id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.rodar-70-saida
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: código de Aljaž Krpan e Janez Povh (arXiv:2607.11726), rodado aqui
fonte_url: https://github.com/Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules
fonte_data: 2026-11-24
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/labs/clique-maximo-espacos/experimentos/krpan-povh/rodar-70.saida.txt
alvo_sha256: 1a23b574aae7d93671a31172f1becb0eff6b65e9bddb3b3b7a25f49e06b1369d
---

# Saída do código de Krpan-Povh nos 70 grafos da §79

Pedido do Guilherme em chat (2026-11-24): *"Sim, rodar nos 70"*.

Gerador: `node rodar-70.js <ub_improve.exe> <pasta_json> <pasta_trabalho> 300 8`, com os JSON gravados por `DUMP=<pasta> node ../corrida-final.js <itens>` (itens: `todos`, os 22 J:/P: tirados dos nomes da tabela da §79 e os 32 Z: da §77; J:8:15:0.6 coincide com o de `todos`, conferido com `cmp`). O binário vem de `compilar.sh` (commit deles 79d3fe7, sem MOSEK). Uma linha por corrida: algoritmo, n, arestas, piso, teto final, d, se certificou ω, se o clique impresso foi conferido contra a matriz, segundos de relógio e nome.

- 140 corridas: 70 grafos × (`greedy dsatur tc`, `greedy dsatur tc_struc`). Limite de 300 s cada, 8 ao mesmo tempo numa máquina de 12 núcleos (`nproc`). O tempo é de relógio com 8 processos juntos; não é tempo isolado.
- Não conta consultas de aresta. O código deles usa palavras de bits; a régua da §74 não se aplica.
