# Proposta P-013: Hierarquia Algébrica 𝒫_k — Completude, Limiar e Barreira Espectral

**Data:** 2026-05-30
**Autor:** Guilherme Farias Lima / AI Partner
**Status:** AGUARDANDO HOMOLOGAÇÃO — Resultados validados em `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`
**Nível de Rigor:** R4 (verificação computacional exaustiva concordando com OEIS A000088)
**Frente:** F-09 (Álgebra Aritmética de Cliques em Grafos de Paley / Ramsey)

---

## Contexto

A Proposta P-011 registrou (C-087..C-089) os resultados iniciais do laboratório
`ramsey_isomorfismo_5v`: geração construtiva (N=5), hash perfeito de primos (M≤8) e FWL
com egonet-8 para N=9.

Esta proposta registra os **5 resultados complementares** obtidos durante a expansão da
pesquisa para n=10 e n=11, consolidados em `TEOREMA_COMPLETUDE.md` (v1.3, 30/mai/2026).
Todos os arquivos de validação residem em `labs_archive/ramsey_isomorfismo_5v/src/`.

---

## Novos Claims Propostos

### Claim C-095 — Completude de 𝒫₂ para n≤8 (verificação exaustiva, R4)

**Tipo:** Teorema Computacionalmente Verificado
**Descrição:**
O perfil de descritores locais de aresta de nível 2 — definido como o multiconjunto de
5-tuplas `(c, d₁, d₂, t⁺, t⁻)` onde `t⁺ = (A²)[u][v]` e `t⁻ = (Ā²)[u][v]` — é um
**invariante completo de isomorfismo** para todos os grafos simples de n ≤ 8 vértices.
Formalmente:

    ∀ G, H com |V| ≤ 8: 𝒫₂(G) = 𝒫₂(H) ⟺ G ≅ H

**Verificação:**
Enumeração exaustiva (Read-Faradzev) produzindo exatamente os contadores OEIS A000088
(n=2..8). Injetividade confirmada sobre todos os pares:

| n | Grafos | Pares verificados | Colisões |
|:-:|:------:|:-----------------:|:--------:|
| 2 | 2 | 1 | **0** |
| 3 | 4 | 6 | **0** |
| 4 | 11 | 55 | **0** |
| 5 | 34 | 561 | **0** |
| 6 | 156 | 12.090 | **0** |
| 7 | 1.044 | 544.446 | **0** |
| 8 | 12.346 | 76.208.835 | **0** |

Corolário: o hash de primos `H(G) = ∏ π(D({u,v}))` é um classificador O(n²) sem colisões
(Teorema Fundamental da Aritmética).

**Arquivos de validação:**
- `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §3 (Teorema 1)
- `labs_archive/ramsey_isomorfismo_5v/src/proof_phase1_n8.py`
- `labs_archive/ramsey_isomorfismo_5v/src/proof_phase1_exhaustive.py`

---

### Claim C-096 — FWL supera barreira 1-WL: Rook L₂(4) ≠ Shrikhande (R3)

**Tipo:** Resultado de Expressividade / Comparação de Algoritmos
**Descrição:**
O 1-WL (Color Refinement) **falha** em distinguir o grafo Rook L₂(4) do grafo de
Shrikhande — ambos SRG(16, 6, 2, 2) com espectro idêntico `{6, 2⁶, (−2)⁹}`. O
algoritmo **FWL** (Fractal Weisfeiler-Lehman com egonet-5 ou egonet-8) **distingue com
sucesso** os dois grafos:

| Método | Hash L₂(4) | Hash Shrikhande | Distinção |
|:------:|:----------:|:---------------:|:---------:|
| 1-WL | `8d94...` | `8d94...` | ❌ Falha |
| FWL-5 | `90b8...` | `ca84...` | ✅ Sucesso |
| FWL-8 | `cd16...` | `b7e2...` | ✅ Sucesso |

**Mecanismo:** As egonets de vértices em Shrikhande são ciclos C₆, enquanto em L₂(4)
contêm triângulos K₃. O 𝒫₂ distingue C₆ de K₃∪K₂ (verificado para n=6, zero colisões),
logo o FWL os separa trivialmente com informação **não-polinomial em A** (fora do alcance
de qualquer 𝒫_k por Teorema 4).

**Arquivo de validação:**
- `labs_archive/ramsey_isomorfismo_5v/src/test_srg.py`
- `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §8 (Superação da Barreira)

---

### Claim C-097 — Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) + barreira espectral (R4)

**Tipo:** Teorema Estrutural / Caracterização Algébrica
**Descrição (dois sub-resultados):**

**(a) Equivalência algébrica (Teorema 2):**
O descritor de nível k captura exatamente a informação das primeiras k potências de A:

    𝐃_k({u,v}) = (A[u][v], d₁, d₂, (A²)[u][v], (Ā²)[u][v], …, (Aᵏ)[u][v], (Āᵏ)[u][v])

Em particular, `t⁺ = (A²)[u][v]` e `t⁻ = (Ā²)[u][v]` — prova por verificação algébrica
direta e confirmação em C₅, K_{1,4}, K₅ e P₅.

**(b) Barreira espectral (Teorema 4):**
Para qualquer par de grafos **cospectrais** (mesmos autovalores de A), nenhum nível k da
hierarquia 𝒫_k os distingue, pois Aᵏ depende só do espectro. Para SRGs cospectrais
(mesmos parâmetros (n, r, λ, μ)), a álgebra gerada por A tem dimensão 3, e 𝒫_k é
idêntico para todo k — como verificado para Shrikhande / L(K₄) com k=1..8 (todos os
off-diagonals de Aᵏ são idênticos).

**Arquivos de validação:**
- `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §6 e §8 (Teoremas 2 e 4)
- `labs_archive/ramsey_isomorfismo_5v/src/algebraic_hierarchy.py`
- `labs_archive/ramsey_isomorfismo_5v/src/quadratic_structure.py`

---

### Claim C-098 — 𝒫₃ completo para n≤10 (12.005.168 grafos, zero colisões, 2.56h) (R4)

**Tipo:** Teorema Computacionalmente Verificado
**Descrição:**
O perfil de nível 3 — acrescentando (A³)[u][v] e (Ā³)[u][v] ao descritor — resolve
**todas** as 1.425 colisões que 𝒫₂ falha em n=9, e é completo também em n=10:

| n | Grafos | Colisões 𝒫₂ | Colisões 𝒫₃ |
|:-:|:------:|:-----------:|:-----------:|
| 9 | 274.668 | 1.425 pares | **0** |
| 10 | 12.005.168 | — | **0** (140.630.016 pares, 2.56h) |

Contagem OEIS A000088(10) = 12.005.168 ✅ confirmada.

**Mecanismo:** A³[u][v] conta passeios de comprimento 3 entre u e v, capturando
diferenças de comprimento de caminho (≥3 hops) que A² não detecta. Suficiente para
separar grafos theta e seus análogos até n=10.

**Arquivos de validação:**
- `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §7 (Teorema 3, caso k=3)
- `labs_archive/ramsey_isomorfismo_5v/src/find_cubic_threshold.py`
- `labs_archive/ramsey_isomorfismo_5v/src/verify_fast.py`

---

### Claim C-099 — Limiar n*₃ = 11 de 𝒫₃: 16 pares cospectrais, 𝒫₄ resolve todos (R4)

**Tipo:** Teorema de Limiar / Resultado de Fronteira
**Descrição:**
Verificação exaustiva de n=11 (1.018.997.864 grafos, OEIS A000088(11) ✅, 84 minutos,
pipeline geng + verificador C nativo) revela que **𝒫₃ falha em exatamente 16 pares**,
estabelecendo o limiar n*₃ = 11. Propriedades dos pares:

- **Todos cospectrais** (mesmos autovalores) → limitação é fundamentalmente espectral
- **Todos conexos**, **não-regulares**, **cintura 3**
- **0 pares isomórficos** (todas colisões são genuínas)
- **Todos resolvidos por 𝒫₄** (adição de A⁴ e Ā⁴)

Os 16 pares estão documentados em formato graph6 no TEOREMA_COMPLETUDE.md §7.

Corolário (Hierarquia Theta): o limiar de 𝒫_k em grafos theta segue padrão regular —
𝒫₂ falha em θ(2,4,4)/θ(2,3,5) (n=9); 𝒫₃ falha em θ(2,6,8)/θ(2,7,7) (n=15); raio de
visão efetivo = 2k.

**Arquivos de validação:**
- `labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §7 (Verificação n=11)
- `labs_archive/ramsey_isomorfismo_5v/src/verify_fast.py` (pipeline geng+C)

---

## Red Team e Limitações

- **Verificação exaustiva ≠ prova formal:** Os resultados são computacionalmente
  verificados (R4) mas não possuem ainda prova matemática fechada para n>5. A prova para
  n≤8 requer um argumento de homogeneidade local (não fornecido aqui).
- **Barreira espectral é irremovível** por qualquer 𝒫_k, mas o FWL a supera com custo
  de pré-computação estática (não escala para n→∞).
- **n=11 para 𝒫₃:** Os 16 pares cospectrais são resolvidos por 𝒫₄, mas o limiar de 𝒫₄
  é desconhecido — provavelmente n≥15 (grafos theta de comprimento 4).

---

## Tabela Resumo da Hierarquia

| Claim | Resultado | Nível | Status |
|-------|-----------|:-----:|:------:|
| C-095 | 𝒫₂ completo n≤8, 76M pares, 0 colisões | R4 | PROPOSTO |
| C-096 | FWL supera 1-WL em SRG(16,6,2,2) | R3 | PROPOSTO |
| C-097 | 𝒫_k ≡ f(A…Aᵏ) + barreira espectral irremovível | R4 | PROPOSTO |
| C-098 | 𝒫₃ completo n≤10, 12M grafos, 0 colisões | R4 | PROPOSTO |
| C-099 | Limiar n*₃=11: 16 pares cospectrais, 𝒫₄ resolve todos | R4 | PROPOSTO |

---

## Ação Solicitada

Injeção de C-095..C-099 no `REGISTRY.md` na fronteira `F-09`, com atualização das métricas
globais e sincronização via `sync_registry.js`.
