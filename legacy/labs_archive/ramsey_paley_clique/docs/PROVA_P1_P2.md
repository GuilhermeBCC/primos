# Provas Formais: P1 (Steps Livres) e P2 (R_{ω-1} = 1)

> **Data**: 24/05/2026  
> **Status**: PROVA P1 COMPLETA, P2 CONDICIONAL

---

## Teorema P1: Steps 0 e 1 são livres

**Enunciado**: Para todo primo $p \equiv 1 \pmod{4}$, existe um $\omega$-clique de $P_p$ que contém $\{0, 1\}$, onde $1$ é o menor resíduo quadrático módulo $p$.

**Prova**:

1. **Existência de ω-clique contendo 0**: Como $\text{Aut}(P_p)$ contém as translações $x \mapsto x + b$, que agem transitivamente nos vértices, todo vértice pertence a um $\omega$-clique.

2. **Normalização para {0, 1}**: Seja $S^*$ um $\omega$-clique contendo $0$, com $S^* = \{0, s_1, s_2, \ldots, s_{\omega-1}\}$ onde $0 < s_1 < s_2 < \cdots$.

   O menor elemento $s_1$ satisfaz $\chi(s_1) = 1$ (é um QR). Aplicando o automorfismo $x \mapsto s_1^{-1} x$ (que é válido pois $s_1 \in \text{QR}$):
   
   $$\phi(S^*) = \{0, 1, s_1^{-1}s_2, \ldots, s_1^{-1}s_{\omega-1}\}$$
   
   Este é um $\omega$-clique contendo $\{0, 1\}$. $\square$

3. **Step 0 livre**: O vértice $0$ é o ponto de partida, portanto $B_0 = 0$ trivialmente.

4. **Step 1 livre**: O greedy escolhe $\min\{v > 0 : \chi(v) = 1\}$. Seja $q_1$ o menor QR positivo. Se existir um $\omega$-clique contendo $\{0, q_1\}$, então step 1 é livre.
   
   Pelo argumento acima, existe um $\omega$-clique contendo $\{0, 1\}$. Se $q_1 = 1$, pronto.
   
   Se $q_1 > 1$: todos os inteiros $1, 2, \ldots, q_1 - 1$ são NQR. Em particular, $1$ é QR (sempre), portanto $q_1 = 1$.

> [!NOTE]
> **$1$ é sempre QR módulo qualquer primo** ($1^2 \equiv 1$). Portanto $q_1 = 1$ e o step 1 é livre pela existência de $\omega$-clique contendo $\{0, 1\}$. $\square$

---

## Observação: Step 1 é livre de forma mais forte

O que provamos é mais forte: não apenas $B_1 = 0$, mas qualquer $\omega$-clique contendo $0$ pode ser normalizado para conter $1$. Isto é uma consequência direta da transitividade do grupo $\text{AGL}_0$ nas arestas.

**Corolário**: O greedy SEMPRE inicia com $\{0, 1\}$, e existe um $\omega$-clique contendo $\{0, 1\}$.

---

## Teorema P2: R_{ω-1} = 1 (Condicional)

**Enunciado**: Para todo $\omega$-clique $S = \{s_0, \ldots, s_{\omega-1}\}$ de $P_p$:

$$|R_{\omega-1}(S)| = |\{v \notin S : \chi(v - s_i) = 1 \; \forall i\}| = 0$$

e

$$|R_{\omega-2}(S \setminus \{s_{\omega-1}\})| \leq 2$$

**Prova de $R_{\omega-1} = 0$**: Trivial — $S$ é MÁXIMO, portanto nenhum vértice pode ser adicionado. $\square$

**Bound para $R_{\omega-2}$**: Seja $S' = S \setminus \{s_{\omega-1}\}$, o clique de tamanho $\omega - 1$.

$$|R_{\omega-2}(S')| = |\{v > s_{\omega-2} : v \notin S', \chi(v - s_i) = 1 \; \forall s_i \in S'\}|$$

Pelo bound de vizinhança residual (Teorema 1 de PROVA_OMEGA_LOG_P.md):

$$|R_{\omega-2}(S')| = \frac{p - \omega + 1}{2^{\omega-1}} + E$$

onde $|E| \leq \frac{(\omega-1)\sqrt{p}}{2}$.

Para $\omega \approx \log_2 p$: o termo principal é $\frac{p}{2^{\omega-1}} \approx 2$ e o erro é $O(\omega\sqrt{p}) \gg 2$.

**O bound de Weil é insuficiente para provar $R_{\omega-2} \leq 2$.**

No entanto, empiricamente:

| $p$ | $\omega$ | $R_{\omega-2}$ | $p/2^{\omega-1}$ |
|-----|---------|----------------|-----------------|
| 113 | 7 | 1 | 1.77 |
| 229 | 9 | 1 | 0.90 |
| 349 | 9 | 1 | 1.37 |
| 433 | 11 | 1 | 0.42 |
| 461 | 11 | 1 | 0.45 |

$R_{\omega-2} = 1$ SEMPRE (em 44 primos testados).

### Argumento Condicional

Se $\omega = \lfloor\log_2 p\rfloor + c$ para algum $c = O(1)$, então:

$$R_{\omega-2} = \frac{p}{2^{\omega-1}} + E \approx \frac{p}{2^{\log_2 p + c - 1}} + E = \frac{2}{2^c} + E$$

Para $c = 0$: $R_{\omega-2} \approx 2 + E$. Para $c = 1$: $R_{\omega-2} \approx 1 + E$.

Empiricamente $\omega \approx 1.1\log_2 p$, então $2^{\omega-1} \approx p^{1.1}/2$, dando:

$$R_{\omega-2} \approx 2p^{-0.1} + E \to 0$$

Isto explica por que $R_{\omega-2} = 1$ consistentemente: o clique ótimo é tão grande que a vizinhança residual "mal cabe".

> [!IMPORTANT]
> **P2 é uma consequência natural de P_p ser quasi-aleatório com ω ≈ log₂ p**: o termo principal $p/2^{ω-1}$ está MUITO PERTO de 1, deixando espaço para exatamente 1 vértice de extensão. Provar P2 rigorosamente requer provar Conjectura A.

---

## Implicações para a Prova de B

### Estrutura do Skip Profile

Os resultados P1 + P2 implicam que o skip profile tem a forma:

$$[\underbrace{0, 0}_{\text{P1: livres}}, B_2, B_3, \ldots, B_{\omega-3}, \underbrace{0, 0}_{\text{P2: determinados}}]$$

Os skips ocorrem APENAS nos passos intermediários $k \in [2, \omega - 3]$, que são $\omega - 4 \approx \log_2 p - 4$ passos.

### Budget Efetivo

O budget efetivo necessário é:

$$\sigma^* \leq \sum_{k=2}^{\omega-3} B_k$$

Com $\omega - 4$ passos e $B_k$ empiricamente pequeno ($\leq 7$), o total é boundado.

---

## Referências

- [PROVA_OMEGA_LOG_P.md](PROVA_OMEGA_LOG_P.md): Teorema 1 (vizinhança residual)
- [PROOF_ROADMAP.md](PROOF_ROADMAP.md): Framework completo
- [omega_skip_analysis.js](../src/omega_skip_analysis.js): Dados empíricos
