---
id: research.historico.labs-clique-maximo-espacos-de-para-grafo-modelo2-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/de-para-grafo-modelo2-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — de-para-grafo-modelo2-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu um de-para de equivalência grafo ↔ modelo atual, destacando onde trabalhar para completar a paridade. Junta os relatórios do modelo 2 e confere as linhas sem medição com de-para-modelo2.js (C1 a C5: conjunto independente, grau por Möbius, produto, inserção de aresta, custo da codificação). Conclusão: a paridade quebra na codificação, onde grafos aleatórios gastam k ≥ n primos em 9 de 12 casos, contra k/n = 0,0013 nos inteiros. | d9787df1eff7 |
| 2 | 2026-12-01 | arquiteto | conferência pedida pelo Guilherme em chat, 2026-12-01 | correcao | Corrige as linhas complemento e conjunto independente, que estavam marcadas ✘. possibilidades-paridade.js P2 a P4 (36/36) mostram tradução perfeita: complemento = mesmos números com mdc > 1; independente com critério exato nas codificações um primo por não-aresta e um primo por independente maximal. Só a cobertura gulosa perde o primo comum. | 1a9ad9846999 |
