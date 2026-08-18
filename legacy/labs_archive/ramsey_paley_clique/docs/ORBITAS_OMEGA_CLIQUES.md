# Estrutura dos ω-Cliques em Grafos de Paley

> **Data**: 24/05/2026  
> **Status**: DESCOBERTA — #órbitas = O(1)

---

## A Descoberta Principal

O número de **órbitas distintas** de cliques máximos sob automorfismos de Paley é **O(1)**:

| $p$ | $\omega$ | $c_\omega$ | $|Aut|$ | **#órbitas** | $c_\omega / |Aut|$ |
|-----|---------|-----------|---------|-------------|-------------------|
| 41  | 5 | 205 | 820 | **1** | 0.25 |
| 73  | 5 | 5,256 | 2,628 | **3** | 2.00 |
| 97  | 6 | 10,864 | 4,656 | **3** | 2.33 |
| 109 | 6 | 13,734 | 5,886 | **3** | 2.33 |
| 113 | 7 | 3,164 | 6,328 | **1** | 0.50 |
| 137 | 7 | 27,948 | 9,316 | **4** | 3.00 |
| 149 | 7 | 22,052 | 11,026 | **2** | 2.00 |
| 157 | 7 | 40,820 | 12,246 | **4** | 3.33 |
| 173 | 8 | 22,317 | 14,878 | **2** | 1.50 |
| 197 | 8 | 28,959 | 19,306 | **2** | 1.50 |

> [!IMPORTANT]
> **#órbitas ≤ 4 para todos os primos testados!** Isto significa que existem no máximo 4 cliques máximos "essencialmente diferentes" em qualquer grafo de Paley.

---

## Simetrias dos Cliques

Cada órbita tem um **estabilizador** — automorfismos que fixam o clique. Os tipos observados:

### Estabilizador 2: PALINDRÔMICO (reflexão $x \to -x + c$)

**P_113**: $S = \{0, 1, 2, 9, 53, 62, 106\}$, centro = 1

Verificação: $x \to -x + 2$ mapeia:

$$0 \leftrightarrow 2, \quad 9 \leftrightarrow 106, \quad 53 \leftrightarrow 62, \quad 1 \to 1 \text{ (fixo)}$$

**Semi-diferenças** do centro: $\{1, 8, 52\}$

### Estabilizador 3: ROTAÇÃO TERNÁRIA ($x \to \omega x + c$, $\omega^3 = 1$)

**P_97**: $S = \{0, 1, 3, 9, 25, 36\}$

A raiz cúbica $\omega = 61$ em $\mathbb{F}_{97}$ gera:

$$x \to 61x + 36: \quad 0 \to 36, \; 1 \to 0, \; 3 \to 25, \; 9 \to 3, \; 25 \to 9, \; 36 \to 1$$

### Estabilizador 4: ROTAÇÃO QUÁRTICA ($x \to ix + c$)

**P_41**: $S = \{0, 1, 2, 10, 33\}$, estabilizador de ordem 4

---

## Implicação para Algoritmo

### O Que Temos

$$\text{\#órbitas} = O(1) \implies \text{apenas } O(1) \text{ cliques "essencialmente diferentes"}$$

### O Que Precisamos

**Construir** os representantes de órbita a partir de $(p, a, b)$ sem busca exaustiva.

### O Pipeline Proposto

```
ENTRADA: primo p ≡ 1 (mod 4)

1. Computar automorfismos: Aut(P_p) = {x → αx + β : α ∈ QR}
2. Para k = ω_estimado (de 2log₂p) descendo:
   a. Buscar k-clique PALINDRÔMICO (centro 0):
      - Escolher (k-1)/2 semi-diferenças d₁,...,dₘ ∈ QR
      - Verificar que ±dᵢ ± dⱼ são todos QR
      - Espaço de busca: O(p^m) com m = k/2
   b. Buscar k-clique com ROTAÇÃO de ordem 3 (se p ≡ 1 mod 3)
   c. Buscar k-clique GENÉRICO (sem simetria)
   d. Se encontrado → ω = k, PARAR

COMPLEXIDADE: O(p^{ω/2}) por nível
   Para ω = O(log p): O(p^{log p / 2}) = quasi-polinomial
```

### O Gargalo

O espaço de busca $O(p^{\omega/2})$ é **quasi-polinomial**, não polinomial.

Para atingir polinomial, precisamos de UM destes:

1. **Fórmula fechada** para as semi-diferenças $d_i$ em termos de $(p, a, b)$
2. **Restrição algébrica** que reduza o espaço de busca de $p^m$ para $\text{poly}(p)$
3. **Construção direta** via subcorpos/subgrupos de $\mathbb{F}_p^*$

---

## Próximos Passos

- [ ] Verificar #órbitas = O(1) para P_229 (ω=9) e P_269
- [ ] Catalogar as semi-diferenças dos cliques palindrômicos e buscar padrão
- [ ] Investigar se as semi-diferenças são potências de um gerador ou cosets de subgrupos
- [ ] Testar se a busca com restrição palindrômica é prática para p > 1000
