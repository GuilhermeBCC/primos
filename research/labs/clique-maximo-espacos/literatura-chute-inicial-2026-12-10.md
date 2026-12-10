---
id: research.labs.clique-maximo-espacos.literatura-chute-inicial-2026-12-10
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Chute inicial em grafo aleatório: o que a literatura tem, antes de construir o algoritmo

> [!aviso] **Os resultados citados não são deste projeto.** Pedido do Guilherme em chat (2026-12-10): *"vamos criar
> um novo algoritmo para busca do clique maximo usando a abordagem abaixo: a partir de um grafo aleatório, dar um bom
> chute, avaliar o chute. qual o melhor chute inicial em um grafo aleatório? buscar o que existe na literatura"*.
> Busca feita pelo agente (arquiteto, em chat). Nada passou por `revisor-critico` nem `revisor-integrador`.
> Esta nota é a busca externa **antes** do primeiro experimento (`AGENTS.md` §2.13).

## 0. Fontes e profundidade

| fonte | o que se usou | leitura |
|---|---|---|
| A. Kireeva, *Low-degree hardness of finding the largest clique in Erdős–Rényi graph (problems 36-38)*, blog randomstrasse101 (ETH), 2026-06-05 | guloso, lacuna log₂n, Conjecture 35, referências | `[LIDO — texto completo, por subagente de leitura; enunciados dos problemas 36–38 não estavam no texto extraído]` |
| T. Le, A. Pavan, X. Pérez-Giménez, N. V. Vinodchandran, arXiv:2611.28307 (2026-11-20) | tempo para (1+η)log n; enumeração n^{½ log n}; amostragem de Karp | `[LIDO — abstract e introdução; §3.2 só por resumo, fim do HTML não lido]` |
| A. Das Sarma, A. Deshpande, R. Kannan, arXiv:0807.5111 | guloso modificado, subgrafos densos | `[NÃO LIDO — só resultado de busca]` |
| N. Alon, M. Krivelevich, B. Sudakov, *Finding a large hidden clique in a random graph* (1998) | conjectura de dureza para (1+ε)log₂n | `[NÃO LIDO — só resultado de busca]` |
| D. Gamarnik, M. Rácz, G. Schoenbach, arXiv:2605.03893 (2026-05-05) | dureza ótima de online em subgrafo induzido comum | `[LIDO — abstract]` |
| F. Mascia, página do conjunto DIMACS (iridia.ulb.ac.be/~fmascia/maximum_clique) | C2000.9 ≥ 80, primeiro achado por Grosso et al. 2007 | `[NÃO LIDO — só resultado de busca]` |
| R. Rossi, D. Gleich, A. Gebremedhin, M. Patwary, PMC (2014/2015) | heurística inicial gulosa em ordem decrescente de core | `[NÃO LIDO — só resultado de busca]` |
| W. Pullan, H. Hoos, DLS-MC (JAIR 2006); Q. Wu, J.-K. Hao, tabu multistart (JOCO 2011) | busca local que chega ao recorde | `[NÃO LIDO — só resultado de busca]` |

## 1. Teoria: em G(n,1/2), o melhor chute polinomial conhecido é o guloso, e ele acha metade

- **O tamanho do alvo.** O clique máximo de G(n,1/2) concentra em cerca de 2·log₂ n (Kireeva; Le et al.).
- **O guloso** (Grimmett & McDiarmid 1975, via Kireeva): pega um vértice, depois qualquer vértice adjacente a todos
  os já pegos. Cada passo corta os candidatos pela metade, então acha cerca de **log₂ n**: metade do ótimo.
- **O problema aberto de Karp (1976).** Achar em tempo polinomial um clique de (1+ε)·log₂ n em G(n,1/2). Aberto há
  50 anos (`node -e`: `anos_Karp 50`, de 1976 a 2026) (Le et al., introdução; Kireeva). Alon–Krivelevich–Sudakov conjecturam que não existe `[NÃO LIDO]`.
- **Evidência de dureza, nenhuma prova.**
  - Metropolis (Jerrum 1992) precisa de tempo superpolinomial acima de log n `[NÃO LIDO — citado por resultado de busca]`.
  - Low-degree: Wein 2022 (conjunto independente) é lido por Kireeva como previsão de que polinômios de grau
    o((log n)²) falham acima de log₂ n. A "Conjecture 35" do post (AIM 2024) é a versão para clique, **não provada**.
  - Gamarnik et al. 2026 provam dureza ótima de algoritmos **online** para subgrafo induzido comum de dois G(n,1/2)
    (guloso chega a 2log₂n, nada online passa de (2+ε)log₂n). Pelo abstract, não é o clique de um grafo só.
- **O melhor exato conhecido** em G(n,1/2) é a enumeração, em n^{(½+o(1))log n} (Le et al., introdução).
  Le et al. acham clique de (1+η)log n em n^{(η²/2+o(1))log n}, antes n^{(½+o(1))log n}. Eles mostram que um
  **amostrador** quase uniforme de cliques de (1+η)log n daria clique máximo mais rápido (Teorema 3.7, expoente
  (½ − η²/2)); para a versão de **busca** a implicação não é conhecida ("No such implication is currently known").

**Consequência para "chutar e avaliar"** `[juízo]`: em G(n,p) os graus concentram, então ordenar por grau, core ou
vizinhança dá pouca informação por vértice. Um chute polinomial que saia sistematicamente de log_{1/p} n
para (1+ε)log_{1/p} n **resolveria o problema de Karp** — esse é o tamanho do que se pede.

## 2. Prática: o chute dos resolvedores é guloso + busca local

- **Exatos** (PMC, MCS, CliSAT) começam com uma heurística barata para ter piso e podar: guloso visitando vértices em
  ordem decrescente de número de core (PMC), ou descascar o vértice de menor grau até sobrar um clique `[NÃO LIDO]`.
- **Heurísticos** que batem recorde em grafo aleatório denso (DIMACS C-família, que são G(n,0,9)) são buscas locais
  com reinício: DLS-MC (penalidade dinâmica por vértice), tabu multistart. O 80 de C2000.9 foi achado primeiro por
  Grosso et al. 2007; antes o recorde era 78, depois 79 `[NÃO LIDO — só resultado de busca]`.

## 3. "Avaliar o chute": o primeiro momento já diz onde vale procurar

Conta do lab, `node research/labs/clique-maximo-espacos/experimentos/primeiro-momento-chao.js`: número **esperado**
de k-cliques, E = C(n,k)·p^{C(k,2)}, com p = densidade medida de cada instância (`fronteira.md` §1).

| instância | chão publicado | log₁₀ E em k = chão | log₁₀ E em chão+1 | log₁₀ E em chão+2 |
|---|---|---|---|---|
| C500.9 | 57 | 3.15 | **1.44** | −0.33 |
| C1000.9 | 68 | 3.57 | **1.62** | −0.38 |
| C2000.9 | 80 | 0.24 | −2.03 | −4.36 |

- [relato: saída de node -e nesta sessão] Lido como G(n,p), espera-se cerca de 10^1.44 ≈ 28 cliques de 58 em C500.9 e 10^1.62 ≈ 42 de 69 em C1000.9.
  Em C2000.9 o 80 já está no limite (E ≈ 1.7) e 81 é improvável (E ≈ 0.009). As potências de 10 saíram de
  `node -e` nesta sessão (`E58_C500 28 E69_C1000 42 E80 1.7 E81 0.009`).
- [relato: saída de primeiro-momento-chao.js nesta sessão] Os valores negativos da tabela (−0.33, −0.38, −2.03, −4.36) saem com sinal.
- **Isto não é prova.** E ≥ 1 não garante que exista (precisa segundo momento), e a instância é um sorteio fixo, não
  a média. É `[hipótese]`: os chãos de C500.9 e C1000.9 podem estar um abaixo do que o grafo tem, e o que falta é
  **achar**, que é exatamente a lacuna da §1.
- A mesma conta com p = 1/2 (`primeiro-momento-gnp.js`): n = 1000 dá 15, n = 4000 dá 18; o guloso chega a log₂ n ≈ 10
  e 12 (`node -e`: `log2_1000 10.0 log2_4000 12.0`) [relato: saída de node -e nesta sessão].

## 4. Onde isto toca a fronteira

Proposta de linha (registrada em `fronteira.md` §6), pelo critério da §2.13:

- **Delta alvo:** um clique de **58 em C500.9** ou **69 em C1000.9** — o chão publicado sobe um. Verificar um
  clique é trivial e qualquer terceiro confere: o certificado é a lista de vértices.
- **Por que este** `[juízo]`: é o único número publicado que um algoritmo de "chute + avaliação" move diretamente; a
  §3 diz que provavelmente há dezenas desses cliques; e o teto certificado do lab (C-114) já é a metade "avaliar".
- **O que não conta como avanço:** um chute que só repete o 57/68/80 é instrumento.
- **Precedência a conferir antes do primeiro experimento:** se algum trabalho depois de 2024 já subiu esses chãos
  (a revisão arXiv:2403.09742 ainda lista 57/68/80). Registrado como pendente.

## 5. O que ficou sem ler

- Os enunciados dos problemas 36–38 do post de Kireeva (o texto extraído só tinha 35).
- Jerrum 1992, Das Sarma et al., Alon et al., PMC, DLS-MC, Grosso et al. — só por resultado de busca.
- Busca de chão mais novo que 57/68/80 em C500.9/C1000.9/C2000.9.

Fontes: [Kireeva 2026](https://randomstrasse101.math.ethz.ch/posts/clique-low-degree/) ·
[arXiv:2611.28307](https://arxiv.org/abs/2611.28307) · [arXiv:0807.5111](https://arxiv.org/abs/0807.5111) ·
[Alon et al.](https://web.math.princeton.edu/~nalon/PDFS/clique3.pdf) · [arXiv:2605.03893](https://arxiv.org/abs/2605.03893) ·
[DIMACS (Mascia)](https://iridia.ulb.ac.be/~fmascia/maximum_clique/) ·
[Rossi et al. 2015](https://www.cs.purdue.edu/homes/dgleich/publications/Rossi%202015%20-%20max-clique.pdf) ·
[DLS-MC](https://ia601009.us.archive.org/22/items/arxiv-1109.5717/1109.5717.pdf) ·
[Wu & Hao 2011](https://leria-info.univ-angers.fr/%7Ejinkao.hao/papers/JOCONov2011.pdf)
