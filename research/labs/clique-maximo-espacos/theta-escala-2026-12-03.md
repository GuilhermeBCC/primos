---
id: research.labs.clique-maximo-espacos.theta-escala-2026-12-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Marco 1 da fronteira: teto de theta certificado em vizinhanças de C1000.9

Pedido do Guilherme (2026-12-02): "Sim, começar aqui", depois da [[research/labs/clique-maximo-espacos/fronteira.md]].
O delta alvo é certificar ω(C1000.9) ≤ 114, contra o teto publicado de 115 (Krpan & Povh, arXiv:2607.11726, §9.2,
`[LIDO — texto completo]`).

Fonte de tudo abaixo: `experimentos/theta-escala.js`. Os controles vêm de `node theta-escala.js controle`. As medições
ficam em `experimentos/theta-escala/*.saida.txt`, rodadas com `R=40 K=140 MUMIN=0.2` e o número de iterações gravado na
primeira linha de cada comando, no sidecar de cada saída.

## O instrumento

- **Teto.** Toda matriz simétrica M com 1 na diagonal e nas arestas de G[W] (entradas livres nas não-arestas) dá
  ω(G[W]) ≤ λ_max(M).
  - Prova: se K é clique e x é o indicador de K, então x'Mx = |K|² e x'x = |K|.
  - Otimizar mal enfraquece o teto, mas não o torna errado.
- **Certificado.** Se (k + 1 − δ)·I − M admite Cholesky, então ω(G[W]) ≤ k.
  - Uma Cholesky em 810 vértices levou cerca de 1 s (`certificado 1051 ms` na aresta 4–1).
  - A margem δ = 1e-6·(k + 1) é `[hipótese]`: a constante rigorosa de arredondamento (Rump 2006) é de memória e não
    foi conferida. Ela só importaria se λ_max caísse a menos de δ de um inteiro, e isso não aconteceu em nenhuma
    medição abaixo.
- **Otimização.**
  - Lanczos com reortogonalização completa dá os 40 maiores pares de Ritz.
  - O gradiente é o da versão suavizada μ·log Σ exp(λ_i/μ), com piso μ ≥ 0,2.
  - O passo é normalizado: cresce 1,15× a cada melhora e cai pela metade depois de 15 iterações sem melhora.
  - A partida é M = J + y·Ā, com y por seção áurea.

## Controles (ω exato por busca)

| grafo | ω exato | dsatur | teto certificado |
|---|---|---|---|
| C5 | 2 | 3 | 2 (λ = 2.2361, o √5 esperado `[relato]`) |
| G(40; 0,9) s1 | 21 | 21 | 21 |
| G(40; 0,9) s2 | 18 | 20 | 18 |
| G(60; 0,9) s3 | 24 | 28 | 24 |
| G(60; 0,8) s4 | 16 | 22 | 17 |
| G(80; 0,9) s5 | 29 | 36 | 30 |

Nos seis vale ω ≤ teto ≤ dsatur. Em quatro o teto bate com ω.

## Medições em C1000.9

| conjunto W | vértices | dsatur | clique guloso em W | teto certificado ω(W) | clique que contém o vértice ou a aresta |
|---|---|---|---|---|---|
| N(1) | 893 | 270 | 54 | 117 | ≤ 118 |
| N(1) ∩ N(2) | 792 | 245 | 51 | 110 | ≤ 112 |
| N(4) ∩ N(1), aresta mediana | 810 | 254 | 52 | 111 | ≤ 113 |
| N(247) ∩ N(148), a maior vizinhança comum | 859 | 270 | 52 | 115 | ≤ 117 |

**A distribuição das vizinhanças comuns** (`node -e` sobre `dados/C1000.9.clq`, 2026-12-02) nas 450079 arestas:
- mínimo 747, média 810.3, mediana 810;
- percentil 90 igual a 826, percentil 99 igual a 838, máximo 859 (aresta 247–148).

**O que o alvo exige.** Para ω(C1000.9) ≤ 114, nenhuma aresta pode estar num clique de 115 vértices. Para isso basta que
a vizinhança comum de cada aresta tenha teto ≤ 112, ou seja, λ < 113.

| aresta | primeira iteração com λ < 113 | tempo até lá |
|---|---|---|
| 1–2 | 525 | 150 s |
| 4–1 | 650 | 411 s (rodando em paralelo com outra medição) |
| 247–148 | nunca, em 1500 iterações | o melhor foi 115.3710 |

## Leitura

1. **Medido:** o marco 1 da fronteira foi cumprido em 2026-12-03, antes do prazo de 2026-12-16.
   - Há um teto de theta certificado numa vizinhança de 810 vértices (teto 111 ≤ dsatur 254), com tempo medido.
   - Os controles pequenos passam.
2. **Medido:** no nível da aresta, o teto **já cruza o limiar do alvo** na aresta mediana e na 1–2. Nelas, todo clique
   que contém a aresta tem no máximo 113 e 112 vértices.
   - No nível do vértice ele não cruza: N(1) dá 118.
   - Isso confirma a premissa da fronteira. O ganho está no nível da aresta, que o teto publicado de C1000.9 não usou.
3. **Medido:** a aresta de maior vizinhança comum **não cruza** numa passada só: ela dá ≤ 117, e o alvo pede ≤ 114.
4. `[hipótese]` Quantas cruzam numa passada:
   - um ajuste linear nos três pontos de aresta dá λ ≈ 46.736 + 0.07984·m;
   - por esse ajuste, cruzam as arestas com vizinhança comum ≤ 829, que são 423644 das 450079 (94.1%);
   - três pontos não sustentam extrapolação, então isso é só a ordem de grandeza.

   As que sobram precisam de **descascar iterado**: cada aresta que cai sai do grafo, e as vizinhanças comuns das outras
   ficam mais esparsas.
5. **Medido, e é o obstáculo:** o custo. A 150–411 s por aresta até o limiar, uma passada pelas 450079 arestas leva de
   781 a 2141 dias de relógio, num processo só.
   - O marco 2 precisa de pelo menos duas ordens de grandeza.
   - Caminhos `[juízo]`:
     - parar a otimização assim que a Cholesky certifica o limiar, em vez de convergir;
     - partir da M de uma aresta vizinha (as vizinhanças comuns de uv e uw compartilham a maior parte dos vértices);
     - usar a M boa de N(u) restrita a N(u) ∩ N(v), que também é teto válido por entrelaçamento;
     - paralelizar nos núcleos da máquina, que são 12 (`nproc`);
     - um otimizador de SDP melhor que gradiente de primeira ordem.

## Precedência

- O theta de Lovász como teto de clique é de Lovász (1979) `[NÃO LIDO — de memória]`.
- O uso dele dentro do descascar por vértice e por aresta em C500.9, C1000.9 e C2000.9 é de Krpan & Povh (2026)
  `[LIDO — texto completo]`.
- O certificado por Cholesky de (k + 1)·I − M é técnica padrão de verificação `[NÃO LIDO — de memória]`.
- Nada aqui é avanço pela `AGENTS.md` §2.13: é **instrumento** para o delta. O avanço só existe se ω(C1000.9) ≤ 114 sair
  certificado.
