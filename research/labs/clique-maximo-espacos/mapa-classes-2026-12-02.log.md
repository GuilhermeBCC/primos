---
id: research.historico.labs-clique-maximo-espacos-mapa-classes-2026-12-02
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/mapa-classes-2026-12-02.md
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# Histórico — mapa-classes-2026-12-02.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-02 | arquiteto | pedido do Guilherme 2026-12-02: adotar critério em dois níveis e refazer a tabela de classes | criacao | Mapa consolidado das classes com critério barata (O(log n)) / cara (Θ(n) ou mais) / entre as duas (teto o(n) sem piso que decida), substituindo 'cara = piso ≥ n'. Construções novas conferidas no modo mapa: Kneser K(k,2) teto k (k−1 por argumento; exato k−1 em k=5..7), coprimos 1..n teto π(√n) (exato 1,2,2,2 em n=12..24), multipartido 0. Aleatório p=0,1 reclassificado como caro (esboço). Ainda sem revisão. | 2807ad81f8df |
| 2 | 2026-12-02 | arquiteto | revisão adversarial do mapa (subagente revisor, 2026-12-02) | correcao | Correções do revisor: 'provado' nos pisos por emparelhamento induzido vira 'provado, dado Bollobás' (teorema não lido); Paley com 'piso medido 59'; co-bipartido reescrito como X − n/2 ≤ k* ≤ X (as cores cobrem até n/2 não-arestas), com seção própria; esparso marca [NÃO LIDO] no grau máximo; G(n,p) declara que nenhuma medida do lab chega ao regime assintótico; Leitura 1 registra a tensão com cografo/intervalo; Leitura 3 marca 'ω fácil' como não lido; precedência diz que a literatura não foi buscada para Kneser k−1 e coprimos π(√n). | 51fa9fc1d781 |
| 3 | 2026-12-02 | arquiteto | rodada 'node experimentos/exato-abertas.js 1 mapa' com a variante k − 1 (2026-12-02) | correcao | A versão k − 1 de Kneser deixou de ser só argumento: o script a confere e dá codificação exata (true/true) em k ∈ {5,6,7,8,10,14,20}; exato 4, 5, 6 em k = 5, 6, 7. | 68c1e0d8a514 |
| 4 | 2026-12-03 | arquiteto | piso-kneser-coprimos-2026-12-03.md (revisado) | correcao | Kneser e coprimos saem de 'entre as duas': piso provado (k*(K(m,2)) = m − 1 para m ≥ 6, exato m = 4..7; coprimos = m(n) − 1 para n ≥ 35). Criada a faixa 'intermediária' (subexponencial e superpolinomial, decidida), que o critério em dois níveis não tinha. Leitura 2 respondida por nota; Leitura 4 diz que só resta o esparso. | b12b389814ed |
| 5 | 2026-12-07 | arquiteto | teto-degeneracao-2026-12-07.md (revisado) | correcao | Esparso G(n,c/n) decidido como barata Θ(log n): teto por degeneração, piso por Alon 1986 Teo 1.1 (lido). Nova linha: todo grafo de degeneração fixa tem teto O(log n). Pisos de grade/ciclo/grau limitado/união deixam de depender de Bollobás (não lido) e passam a Alon (lido); ciclo ganha log₂ n + O(log log n) (Alon Cor 1.3 e Ning 2026). Não resta classe 'entre as duas'. | b6c0aa989e93 |
