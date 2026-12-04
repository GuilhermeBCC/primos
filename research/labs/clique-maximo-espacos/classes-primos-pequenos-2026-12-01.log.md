---
id: research.historico.labs-clique-maximo-espacos-classes-primos-pequenos-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/classes-primos-pequenos-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — classes-primos-pequenos-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu a frente 1h: quais classes de grafos têm poucos primos pequenos na codificação A1. classes-primos-pequenos.js mede 15 classes com cota de cima (gulosa) e cota de baixo por contagem (piso por α), 45/45 exatas. Codificação barata: multipartido, coprimos, pares de K_k. Provadamente cara: co-bipartido, Paley, aleatório. Indecididas por causa da heurística: união de cliques e outras. | ec10acd2ba54 |
| 2 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | O script classes-primos-pequenos.js passou a exportar as classes (guarda require.main) para cobertura-melhor.js; saída idêntica conferida com cmp. As classes indecididas foram retomadas em cobertura-melhor-2026-12-01. | ec10acd2ba54 |
| 3 | 2026-12-01 | arquiteto | revisão de cobertura-melhor-2026-12-01 | correcao | Nota acrescentada ao item 2 da Leitura: aleatório p=0,5 tinha sido posto em 'provado caro' com piso abaixo de n; é indício. Critério de cara (piso ≥ n) e estimativa de arranjo (log t) passam a valer pelo relatório seguinte. Texto original mantido. | 20596b415a39 |
| 4 | 2026-12-02 | arquiteto | revisão adversarial do mapa-classes-2026-12-02 | correcao | Nota no co-bipartido: 'cada não-aresta precisa de um primo' ignorava que as classes de cor também cobrem não-arestas (até n/2). Fica X − n/2 ≤ k* ≤ X; o registro original não foi reescrito. | 9ce2eb6d6659 |
