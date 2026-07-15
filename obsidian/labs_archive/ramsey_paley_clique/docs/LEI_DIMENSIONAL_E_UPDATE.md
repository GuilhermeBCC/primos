# Lei Dimensional e Fórmula de Atualização do Polinômio de Cliques

> Data: 22/05/2026
> Lab: ramsey_paley_clique

---

## 1. O Objeto Único: Complexo Simplicial de Cliques

O polinômio de cliques $C(G,t) = \sum c_k t^k$ descreve um **único objeto topológico** — o complexo simplicial $\mathcal{K}(G)$. Cada nível $k$ é uma "fatia dimensional" do mesmo objeto:

```
Dimensão 0:  ● ● ● ...         → vértices    (c₁)
Dimensão 1:  ●──●              → arestas     (c₂)
Dimensão 2:  △                 → triângulos  (c₃)
Dimensão 3:  tetraedro         → K₄          (c₄)
...
Dimensão k-1: k-simplexo       → K_k         (c_k)
```

Para o grafo completo: $C(K_n, t) = (1+t)^n$ = linha de Pascal.
Todo grafo $G$ filtra este universo: $\binom{n}{k} = c_k(G) + c_k(\bar{G}) + M_k$.

---

## 2. Lei Dimensional da Compressão

Quando arestas são comprimidas de $p$ vértices (Paley, espalhado) para $m \approx p/\sqrt{2}$ vértices ($K_m$, concentrado), a amplificação em cada dimensão segue:

$$\boxed{R_k = \underbrace{2^{\binom{k}{2}}}_{\text{ganho de densidade}} \times \underbrace{(1/\sqrt{2})^k}_{\text{perda de volume}} = 2^{k(k-2)/2}}$$

### Tabela de Amplificação

| $k$ | Ganho Densidade $2^{\binom{k}{2}}$ | Perda Volume $(1/\sqrt{2})^k$ | $R_k = 2^{k(k-2)/2}$ | Interpretação |
|:---:|:---:|:---:|:---:|:---|
| 1 | 1 | 0.707 | **0.707** | Contração (menos vértices) |
| 2 | 2 | 0.500 | **1.000** | **Invariante** (arestas conservadas!) |
| 3 | 8 | 0.354 | **2.828** | $2\sqrt{2}$ — CONFIRMADO com 78 primos |
| 4 | 64 | 0.250 | **16** | Convergência mais lenta |
| 5 | 1024 | 0.177 | **181** | Super-exponencial |
| 6 | 32768 | 0.125 | **4096** | Explosão combinatória |

> [!IMPORTANT]
> O expoente $k(k-2)/2$ é **quadrático** em $k$ → crescimento super-exponencial.
> Isso explica por que cliques grandes são exponencialmente mais sensíveis à distribuição de arestas.

### Supressão Extra do Paley

O Paley não é um grafo aleatório — ele suprime cliques mais que o acaso:

| $k$ | $c_k(\text{Paley}) / c_k(\text{aleatório})$ | Supressão |
|:---:|:---:|:---:|
| 2 | 1.000 | Exato |
| 3 | 0.89 | −11% |
| 4 | 0.55–0.86 | −15% a −45% |
| 5 | 0.28 | **−72%** |

A lei real para o Paley: $R_k^{\text{Paley}} = 2^{k(k-2)/2} / \sigma_k(p)$, onde $\sigma_k \to 1$ quando $p \to \infty$.

---

## 3. Fórmula de Atualização do Polinômio de Cliques

### Resultado Principal

$$\boxed{C(G \pm e) = C(G) \pm t^2 \cdot C\big(G[N(u) \cap N(v)]\big)}$$

Onde:
- $e = (u,v)$ = aresta adicionada (+) ou removida (−)
- $N(u) \cap N(v)$ = vizinhos comuns de $u$ e $v$
- $G[S]$ = subgrafo induzido pelo conjunto $S$

### Derivação

Um $k$-clique contendo ambos $u$ e $v$ é $\{u, v\} \cup S$, onde $S$ é um $(k-2)$-clique nos vizinhos comuns $\Gamma = N(u) \cap N(v)$.

Portanto: $\Delta c_k = \pm c_{k-2}(G[\Gamma])$, o que é exatamente $\pm t^2 \cdot C(G[\Gamma])$ quando somado sobre todos os $k$.

### Exemplo: Remover aresta (0,1) de $P_{29}$

```
Γ = N(0) ∩ N(1) = {5, 6, 7, 23, 24, 25}   (|Γ| = λ = 6)
C(G[Γ]) = 1 + 6t + 6t²

Delta: t²·(1 + 6t + 6t²) = t² + 6t³ + 6t⁴
                             ↓    ↓     ↓
                            −1   −6    −6
                          aresta  △    K₄

C(P₂₉)     = 1 + 29t + 203t² + 406t³ + 203t⁴
C(P₂₉ − e) = 1 + 29t + 202t² + 400t³ + 197t⁴   ✅ Verificado
```

### Exemplo: Adicionar aresta (0,1) ao complemento $\bar{P}_{29}$

```
Γ_Ḡ = 7 vértices (μ = 7)
C(Ḡ[Γ]) = 1 + 7t + 9t² + 2t³

Delta: t²·(1 + 7t + 9t² + 2t³) = t² + 7t³ + 9t⁴ + 2t⁵
                                                      ↑
                                                   K₅ SURGE!

C(Ḡ + e) = 1 + 29t + 204t² + 413t³ + 212t⁴ + 2t⁵   ✅ Verificado
```

> [!WARNING]
> Um único swap pode **criar cliques de dimensão superior que não existiam antes** ($K_5$ surge do nada no complemento). Isso confirma a sensibilidade exponencial das dimensões altas.

### Conservação Verificada

| $k$ | $c_k(G) + c_k(\bar{G})$ antes | depois | $\binom{29}{k}$ | $\Delta M_k$ |
|:---:|:---:|:---:|:---:|:---:|
| 2 | 406 | 406 | 406 | 0 |
| 3 | 812 | 813 | 3654 | −1 |
| 4 | 406 | 409 | 23751 | −3 |
| 5 | 0 | 2 | 118755 | −2 |

---

## 4. Complexidade Computacional

### Passos do Update

| Passo | Operação | Complexidade |
|:---:|:---|:---:|
| 1 | $\Gamma = N(u) \cap N(v)$ | $O(d) = O(p)$ |
| 2 | Subgrafo $G[\Gamma]$ | $O(|\Gamma|^2)$ |
| 3 | $C(G[\Gamma])$ até nível $\omega-2$ | $O(|\Gamma|^{\omega-2})$ ← gargalo |
| 4 | Somar polinômios | $O(\omega)$ |

### Veredicto

| Cenário | $\omega$ | Complexidade por swap | Classe |
|:---:|:---:|:---:|:---:|
| $\omega$ constante (ex: $\leq 5$) | Fixo | $O(p^3)$ | ✅ **POLINOMIAL** |
| $\omega = O(\log p)$ | Cresce | $O(p^{\log p})$ | ⚠️ Quasi-polinomial |
| $\omega = O(\sqrt{p})$ | Cresce rápido | $O(p^{\sqrt{p}})$ | ❌ Exponencial |

### Benchmark Empírico (Fórmula vs Brute Force)

| $p$ | $|\Gamma|$ | $\omega$ | T(fórmula) | T(brute) | **Speedup** |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 13 | 2 | 3 | 0.022ms | 0.207ms | **9×** |
| 29 | 6 | 4 | 0.007ms | 0.272ms | **38×** |
| 41 | 9 | 5 | 0.021ms | 1.746ms | **84×** |
| 61 | 14 | 5 | 0.021ms | 9.228ms | **437×** |
| 73 | 17 | 5 | 0.029ms | 21.572ms | **749×** |

> [!NOTE]
> O speedup **cresce com $p$** porque a fórmula reduz o problema de tamanho $n$ para tamanho $|\Gamma| \approx n/4$. Para $p = 73$: **749× mais rápido**.

### Por que É Local

A fórmula é uma **localização**: o efeito de uma aresta $(u,v)$ no polinômio de cliques é determinado APENAS pela vizinhança local — os $\lambda$ ou $\mu$ vizinhos comuns. Não importa o que acontece no resto do grafo.

Para grafos SRG (Paley): $|\Gamma|$ é **constante** ($\lambda$ para arestas, $\mu$ para não-arestas), o que torna o custo de cada update idêntico.

---

## 5. Scripts

| Script | Descrição |
|--------|-----------|
| [clique_poly_update.js](../src/clique_poly_update.js) | Derivação e verificação da fórmula (10 swaps) |
| [complexity_analysis.js](../src/complexity_analysis.js) | Benchmark fórmula vs brute force |
| [dimensional_law.js](../src/dimensional_law.js) | Lei $R_k = 2^{k(k-2)/2}$ |
| [p5_investigation.js](../src/p5_investigation.js) | Convergência $R_3 \to 2\sqrt{2}$ |

---

## 6. Referências Internas

- [PADROES_TRANSICAO_PALEY_CLIQUE.md](PADROES_TRANSICAO_PALEY_CLIQUE.md) — Os 7 padrões P1–P7
- [DO_ENDERECO_A_FORMULA.md](DO_ENDERECO_A_FORMULA.md) — Pipeline combinádico → fórmulas
- [PASCAL_COMBINADIC_GRAFOS.md](PASCAL_COMBINADIC_GRAFOS.md) — Framework Pascal/Combinádico/Grafo
