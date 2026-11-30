---
id: research.historico.labs-clique-maximo-espacos-indice-por-arestas-2026-11-28
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/indice-por-arestas-2026-11-28.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — indice-por-arestas-2026-11-28.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | arquiteto | pedido do Guilherme em chat (2026-11-28): achar a fórmula do índice do clique pelas arestas | criacao | Registra as fórmulas do combToIndex escritas pelas arestas (peso da corrente com a posição lida das descidas, forma telescopada, mudança de camada), a prova de que uma soma fixa por aresta não dá o índice denso para k>=3 e n-k>=3, e a ordem mínima de Möbius medida, com as correções do revisor adversarial. | 881f1e26c32d |
| 2 | 2026-11-30 | arquiteto | pedido do Guilherme em chat (2026-11-29): usar a fórmula das arestas na busca do clique | extensao | Acrescenta §10: a fórmula posta em três buscas exatas (A, B, C1), conferidas contra força bruta; o índice não muda o custo, e isso vale por construção (teste com índice trocado por lixo dá custo idêntico), como apontou o revisor adversarial; o que baixa o custo é o desenho da busca e a ordem dos vértices. Scripts copiados para experimentos/formula-arestas-busca/. | 92b65d5ff78b |
