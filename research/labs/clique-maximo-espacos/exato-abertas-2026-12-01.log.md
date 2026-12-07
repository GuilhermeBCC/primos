---
id: research.historico.labs-clique-maximo-espacos-exato-abertas-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/exato-abertas-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — exato-abertas-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme 2026-12-01: atacar as abertas com cobertura exata em n pequeno | criacao | Cobertura exata (todas as colorações maximais e coberturas) em n ≤ 16 para bipartido, grade, esparso, ciclo e mK_2; piso por emparelhamento induzido via Bollobás; teto O(Δ² log n) probabilístico; redução exata para mK_2 que bate com Sperner até m=12; grade e ciclo fechados como Θ(log n), esparso e bipartido seguem abertos. Pisos e tetos ainda sem revisão adversarial. | 699e3b7d22dd |
| 2 | 2026-12-01 | arquiteto | revisão adversarial (subagente revisor, 2026-12-01) | correcao | Revisão confirmou §1-§3 (força bruta independente em 400 grafos n=4..7, 0 divergências; tabelas reproduzidas). Corrigido: 'indício de cara' do bipartido retirado — todo bipartido tem k* ≤ n/2 (bipartição + I_u), e a heurística (284 em n=256) é frouxa; citação n/log n retirada por contradizer contagem; precedência do grafo coroa (de Caen-Gregory-Pullman, Spencer) acrescentada, com o que pode ser novo limitado à hipótese sobre todas as colorações; teto da §3 escrito como ⌊·⌋+1 e Δ ≥ 1; 'logarítmico' atribuído à prova, não à tabela; custo da DP citado; nota do gerador. | 639e1e2def33 |
| 3 | 2026-12-01 | arquiteto | bipartido-contagem-2026-12-01 | extensao | exato-abertas.js ganhou o modo bip (piso por contagem de bicliques, bipartição fixa exata), o parâmetro fixa em exato() e a recusa de n > 31 (máscaras de 32 bits: (1<<32)−1 = 0). Rodadas registradas aqui têm n ≤ 16 e não foram afetadas; mk2 reproduzido igual. | 639e1e2def33 |
| 4 | 2026-12-02 | arquiteto | uniao-cliques-log-2026-12-02 | extensao | exato-abertas.js ganhou o modo uniao (piso max(12, Bollobás), teto probabilístico, simulação e tentativas com R fixo), usado em uniao-cliques-log-2026-12-02.md. | 639e1e2def33 |
| 5 | 2026-12-02 | arquiteto | mapa-classes-2026-12-02 | extensao | exato-abertas.js ganhou o modo mapa (Kneser, coprimos, multipartido: construção conferida pela codificação e exato em n ≤ 24), usado em mapa-classes-2026-12-02.md. | 639e1e2def33 |
| 6 | 2026-12-07 | arquiteto | teto-degeneracao-2026-12-07.md | correcao | Nota antes da §3: o piso por emparelhamento induzido tem versão lida e melhor (Alon 1986 Teo 1.1, k* ≥ ⌈log₂ m⌉ − 1), e o teto da §3 é o Lema 3.2 de Alon. O texto original fica. | f28f2ac5e941 |
