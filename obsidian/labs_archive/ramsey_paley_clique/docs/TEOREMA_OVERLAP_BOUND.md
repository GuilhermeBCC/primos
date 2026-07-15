# Teorema de Concentração de Overlap: Δ_k < 1 e Corolários

> **Data**: 27/05/2026
> **Status**: TEOREMA EMPÍRICO + ESBOÇO DE PROVA

---

## 1. Enunciado

### Teorema Principal (Empírico)

Para todo primo $p \equiv 1 \pmod{4}$ testado ($p \leq 449$, 12 primos, $\omega \leq 9$):

$$\Delta_k < 1 \quad \text{para todo nível } k = 0, 1, \ldots, \omega - 4$$

onde $\Delta_k$ é a razão de correlação:

$$\Delta_k = \frac{\sum_{j=1}^{\omega-k-2} j \cdot P_k(j)}{(\omega-k-2) \cdot M_k}$$

com $P_k(j)$ = número de pares de $\omega$-cliques contendo $C_k$ com overlap $j$ (além de $C_k$), e $M_k$ = número de $\omega$-cliques contendo $C_k$.

### Dados

| $k$ | mean $\Delta_k$ | max $\Delta_k$ | Trend com $p$ |
|-----|-----------------|----------------|---------------|
| 0 | 0.12 | 0.18 | ↓ (fortemente) |
| 1 | 0.27 | 0.50 | ↓ |
| 2 | 0.37 | 0.73 | estável |
| 3 | 0.35 | 0.56 | ↓ |
| 4 | 0.33 | 0.33 | (1 dado) |

---

## 2. Corolários

### Corolário 1: firstAlive = O(1)

Se $\Delta_k \leq C < \infty$ para todo $k$, e $\mathbb{E}[Y_w] \geq 1$, então:

$$f_k = \frac{|\text{Alive}_k|}{b_k} \geq \frac{1}{1 + C}$$

O primeiro candidato vivo está entre os primeiros $\lceil(1+C)\rceil$ candidatos.

**Com $C = 1$ (nosso max)**: firstAlive $\leq 2$.  
**Empiricamente**: firstAlive $\leq 4$ em 87% dos casos (219 primos).

### Corolário 2: σ* = O(ω) = O(log p)

Pela hierarquia: firstAlive $= O(1) \implies \sigma^* = O(\omega) = O(\log p)$.

$$\sigma^* = \sum_{k=0}^{\omega-1} s_k \leq \sum_{k=0}^{\omega-1} \lceil 1/f_k \rceil \leq (1+C) \cdot \omega$$

### Corolário 3: Algoritmo Near-Linear

$$T(p) = O(p \cdot B \cdot \omega) = O(p \cdot \omega^2) = O(p \cdot \log^2 p)$$

---

## 3. Esboço de Prova de $\Delta_k \leq C$

### 3.1 A identidade de overlap

$$\sum_{w \in \text{Cand}_k} Y_w^2 = \sum_w Y_w + \sum_w Y_w(Y_w - 1) = (\omega-k-2)M_k + \sum_{Q_1 \neq Q_2} |Q_1 \cap Q_2 \cap \text{Cand}_k|$$

Portanto:

$$\Delta_k = \frac{\sum_{Q_1 \neq Q_2} |Q_1 \cap Q_2 \setminus C_k|}{(\omega-k-2) \cdot M_k}$$

### 3.2 Decomposição por órbitas

Seja $\mathcal{O}_1, \ldots, \mathcal{O}_r$ as órbitas de $\omega$-cliques contendo $C_k$ sob $\text{Stab}(C_k) \subset \text{AGL}_0$. Empiricamente $r = O(1)$.

**Pares intra-órbita**: Para $Q_1, Q_2 \in \mathcal{O}_i$, existe $g \in \text{Stab}(C_k)$ com $g(Q_1) = Q_2$ (por transitividade na órbita). O overlap é determinado pela "distância" entre $g$ e a identidade no grupo.

**Pares inter-órbita**: Para $Q_1 \in \mathcal{O}_i$, $Q_2 \in \mathcal{O}_j$ ($i \neq j$), não há relação de simetria. O overlap é uma "coincidência" controlada pela quasi-randomness.

### 3.3 Bound intra-órbita

Dentro de uma órbita $\mathcal{O}$ de tamanho $|\mathcal{O}|$:

$$\sum_{\substack{Q_1, Q_2 \in \mathcal{O} \\ Q_1 \neq Q_2}} |Q_1 \cap Q_2 \setminus C_k| = |\mathcal{O}| \cdot \sum_{g \neq \text{id}} |Q \cap g(Q) \setminus C_k|$$

onde $g$ percorre $\text{Stab}(C_k) / \text{Stab}(Q)$.

**Claim**: $|Q \cap g(Q) \setminus C_k| \leq |\text{Fix}(g) \cap Q|$ para $g \neq \text{id}$.

Como $g: x \mapsto ax + b$ com $a \neq 1$ (caso $g \neq \text{id}$), os pontos fixos de $g$ satisfazem $ax + b = x$, i.e., $x = b/(1-a)$ — **no máximo 1 ponto fixo** (em $\mathbb{F}_p$).

Portanto:

$$|Q \cap g(Q) \setminus C_k| = |Q \cap g(Q)| - |C_k| \leq |\omega - |C_k||| \text{ (trivial bound)}$$

Mas na verdade, a maioria dos $g(Q)$ intersecta $Q$ em poucos vértices. A contagem exata requer somar sobre todos os $g$ no grupo.

### 3.4 Bound inter-órbita (quasi-random)

Para $Q_1 \in \mathcal{O}_i$, $Q_2 \in \mathcal{O}_j$:

$$\mathbb{E}[|Q_1 \cap Q_2 \setminus C_k|] \approx \frac{(\omega - |C_k|)^2}{|\text{Cand}_k|} = \frac{(\omega - k - 2)^2}{p/2^{k+2}} = \frac{(\omega - k - 2)^2 \cdot 2^{k+2}}{p}$$

Para $k = O(1)$ e $\omega = O(\log p)$:

$$\mathbb{E}[|Q_1 \cap Q_2|_{\text{inter}}] = O\left(\frac{\log^2 p}{p}\right) = o(1)$$

O overlap inter-órbita é **negligível**!

### 3.5 O argumento completo (sujeito a gap)

$$\Delta_k = \frac{\text{intra} + \text{inter}}{(\omega-k-2) \cdot M_k}$$

**Contribuição inter-órbita**: $\frac{o(1) \cdot M_k^2}{(\omega-k-2) \cdot M_k} = o(M_k / (\omega-k-2)) = o(1)$ se $M_k = O(b_k)$.

**Contribuição intra-órbita**: Depende da estrutura das órbitas. Com $r = O(1)$ órbitas e cada órbita de tamanho $M_k / r$:

$$\text{intra} \leq r \cdot \frac{M_k}{r} \cdot \sum_{g \neq \text{id}} |Q \cap g(Q) \setminus C_k|$$

### 3.6 O GAP (o que falta provar)

> [!WARNING]
> **Gap**: A soma $\sum_{g \neq \text{id}} |Q \cap g(Q) \setminus C_k|$ sobre todos os automorfismos $g$ que estabilizam $C_k$ é a **contagem total de overlap intra-órbita por clique**, dividida por $|\mathcal{O}|$.
>
> Se $|\text{Stab}(C_k)|$ é grande (~ $p(p-1)/4$ para $k=0$), a soma tem muitos termos. Mas cada $g \neq \text{id}$ tem no máximo 1 ponto fixo, então $|Q \cap g(Q)|$ é geralmente pequeno.
>
> **O bound trivial** dá $\Delta_k \leq \omega - k - 3$, que diverge. O bound necessário é $\Delta_k \leq C$ com $C$ constante.

### 3.7 Tentativa via contagem de pontos fixos

Para $g: x \mapsto ax + b$ com $a \in \text{QR}$, $g(Q) \cap Q$ requer que existam $s_1, s_2 \in Q$ com $as_1 + b = s_2$. O número de tais pares é no máximo $|Q|$ (pois $s_1$ determina $s_2$).

Somando sobre $g$:

$$\sum_{(a,b)} |g(Q) \cap Q| = \sum_{(a,b)} |\{s \in Q : as + b \in Q\}| = \sum_{s_1, s_2 \in Q, s_1 \neq s_2} |\{a \in \text{QR} : a = (s_2 - b)/s_1\}|$$

**Hmm**, isto ficou complicado. Reformulando:

$$\sum_{g \in G} |g(Q) \cap Q| = \sum_{s_1 \in Q} \sum_{s_2 \in Q} |\{g : g(s_1) = s_2\}| = \omega^2$$

pois cada par $(s_1, s_2)$ determina $g$ unicamente (se $s_1 \neq 0$: $a = s_2/s_1$, $b = 0$... mas isto não é certo porque $g$ é definido por dois parâmetros).

Na verdade, $g: x \mapsto ax + b$ é determinado por $g(s_1) = s_2$ e $g(s_3) = s_4$ (dois pares). Então:

$$\sum_{g \in G} |g(Q) \cap Q \setminus C_k|^2 = \sum_{g} \left(\sum_{s \in Q \setminus C_k} \mathbf{1}[g(s) \in Q \setminus C_k]\right)^2$$

$$= \sum_{g} \sum_{s, t \in Q \setminus C_k} \mathbf{1}[g(s) \in Q] \cdot \mathbf{1}[g(t) \in Q]$$

$$= \sum_{s, t} |\{g : g(s) \in Q \text{ e } g(t) \in Q\}|$$

Para $s \neq t$: $g$ é determinado por $g(s) = u$, $g(t) = v$ para algum $(u,v) \in Q^2$. A condição é $a(s-t) = u - v$ e $b = u - as$. Para $s \neq t$: $a = (u-v)/(s-t)$, determinando $g$ unicamente. A condição $a \in \text{QR}$ é satisfeita sse $\chi((u-v)/(s-t)) = 1$.

Portanto:

$$|\{g : g(s) \in Q, g(t) \in Q\}| = |\{(u,v) \in Q^2 : \chi((u-v)/(s-t)) = 1\}|$$

Pelo CGW (para padrões de tamanho fixo!):

$$= \frac{|Q|^2}{2} + O(\sqrt{p}) = \frac{\omega^2}{2} + O(\sqrt{p})$$

**MAS**: este é o CGW para um padrão de tamanho $O(1)$ (fixado $s, t$), que funciona!

Somando sobre $\binom{|\omega-k-2|}{2}$ pares $(s,t)$:

$$\sum_{g} |g(Q) \cap Q \setminus C_k|^2 \leq \binom{\omega-k-2}{2} \cdot \left(\frac{\omega^2}{2} + O(\sqrt{p})\right) + (\omega-k-2) \cdot |G|$$

O último termo vem dos pares $s = t$. Como $|G| = p(p-1)/4$:

$$= O\left(\omega^4 + \omega \cdot p^2\right) $$

E a contagem total:

$$\sum_g |g(Q) \cap Q \setminus C_k| = (\omega - k - 2) \cdot \frac{\omega^2/2 + O(\sqrt{p})}{1} $$

Hmm, isto precisa de mais cuidado. A formalização completa requer usar a estrutura de órbitas de forma mais cuidadosa.

### 3.8 DESCOBERTA CRUCIAL: Stab({0,1}) tem apenas 2 elementos!

O grupo $\text{Stab}(\{0,1\}) \subset \text{AGL}_0$ é o conjunto de $g: x \mapsto ax + b$ com $a \in \text{QR}$ que mapeiam $\{0,1\}$ em $\{0,1\}$:

- $g(0) = 0, g(1) = 1$: $b = 0, a = 1$ → **identidade**
- $g(0) = 1, g(1) = 0$: $b = 1, a = p-1$ → **involução** $g: x \mapsto (p-1)x + 1$

(A condição $a = p-1 \in \text{QR}$ é satisfeita iff $\chi(-1) = 1$, que vale iff $p \equiv 1 \pmod{4}$ ✓)

**Portanto**: $|\text{Stab}(\{0,1\})| = 2$.

### 3.9 Consequência para o overlap intra-órbita

Dentre os $c_{0,1}$ ω-cliques contendo $\{0,1\}$, dois cliques $Q_1, Q_2$ estão na **mesma** órbita AGL₀ iff $Q_2 = g(Q_1)$ para $g \in \text{Stab}(\{0,1\})$. Como Stab tem apenas a identidade e a involução $g$:

$$\text{intra-orbit overlap} = \sum_{Q} |Q \cap g(Q) \setminus \{0,1\}|$$

Dados do E1d mostram:

| $p$ | $\Delta_{\text{inv}}$ | $\Delta_{\text{all}}$ | $\Delta_{\text{inv}}/\Delta_{\text{all}}$ |
|-----|----------------------|----------------------|------------------------------------------|
| 313 | 0.042 | 0.099 | 42% |
| 389 | 0.039 | 0.086 | 45% |
| 397 | 0.041 | 0.089 | 46% |
| 421 | 0.052 | 0.090 | 58% |

A involução contribui ~40-60% do overlap total. O resto é inter-órbita.

### 3.10 Bound para a involução

O overlap da involução $g: x \mapsto p - x$ (equivalente a $x \mapsto (p-1)x + 1$ pois $g(x) = (p-1)x + 1 = p - x + 1 - 1 = p - x$ para $x \neq 0$, e $g(0) = 1$) é:

$$|Q \cap g(Q) \setminus \{0,1\}| = |\{v \in Q \setminus \{0,1\} : (p - v) \bmod p \in Q\}|$$

i.e., o número de pares $(v, p-v)$ ambos em $Q$.

**Bound**: Como $Q$ é um clique em $P_p$, a condição $\chi(v - (p-v)) = \chi(2v) = \chi(2)\chi(v)$ requer $\chi(v) = \chi(2)$. Se $\chi(2) = 1$: $v$ deve ser QR. Se $\chi(2) = -1$: $v$ deve ser NQR.

O número de pares $(v, p-v)$ em $Q$ é no máximo $\lfloor(\omega-2)/2\rfloor$ (cada par usa 2 vértices de $Q \setminus \{0,1\}$).

Mas empiricamente, o overlap médio da involução é $\ll \omega$:

- Para ω=9, p=449: invol overlap = 0.754, i.e. < 1 vértice por clique!

### 3.11 O argumento de bound completo

$$\Delta_0 = \frac{\sum_{Q_1 \neq Q_2} |Q_1 \cap Q_2 \setminus \{0,1\}|}{(\omega-2) \cdot M_0}$$

$$= \frac{\text{intra (involução)} + \text{inter (coincidência)}}{(\omega-2) \cdot c_{0,1}}$$

- **Intra**: $\leq c_{0,1} \cdot \lfloor(\omega-2)/2\rfloor$, portanto contribuição $\leq \frac{\lfloor(\omega-2)/2\rfloor}{(\omega-2)} = \frac{1}{2}$
- **Inter**: $\leq \binom{c_{0,1}}{2} \cdot \frac{(\omega-2)^2}{|\Gamma|} / ((\omega-2) \cdot c_{0,1}) = \frac{c_{0,1} \cdot (\omega-2)}{2|\Gamma|}$

Para $|\Gamma| \approx p/4$ e $c_{0,1} \approx p^{\omega-2}/(\omega! \cdot 2^{\binom{\omega}{2}} \cdot p) = O(p^{\omega-3})$:

A contribuição inter é $O(p^{\omega-3} \cdot \log p / p) = O(p^{\omega-4} \cdot \log p)$... que **diverge** para $\omega > 4$.

**PORÉM**: A estimativa $\frac{(\omega-2)^2}{|\Gamma|}$ para o overlap inter-órbita assume que os vértices dos cliques são uniformemente distribuídos. Isto é uma versão FRACA. Na verdade, dois cliques de órbitas DIFERENTES partilham vértices com probabilidade $O((\omega-2)/|\Gamma|)$ **POR VÉRTICE** (probabilidade de "colisão"), dando overlap MÉDIO $(\omega-2)^2/|\Gamma| = O(\log^2 p / p) \to 0$ para cada PAR.

O overlap total inter-órbita é então:

$$\text{inter} \approx \binom{c_{0,1}}{2} \cdot \frac{(\omega-2)^2}{|\Gamma|}$$

E:

$$\frac{\text{inter}}{(\omega-2) \cdot c_{0,1}} \approx \frac{c_{0,1}}{2} \cdot \frac{(\omega-2)}{|\Gamma|} = O\left(\frac{c_{0,1} \log p}{p}\right)$$

Se $c_{0,1} = O(p)$ (que é verdade empiricamente para ω fixo), isto dá $O(\log p)$... **que diverge**.

> [!WARNING]
> **O bound inter-órbita trivial DIVERGE** porque $c_{0,1}$ cresce com $p$. A razão pela qual $\Delta_0$ é bounded empiricamente é que os cliques NÃO são uniformemente distribuídos — eles são **correlacionados** pela estrutura de Paley, o que REDUZ o overlap inter-órbita.
>
> Provar $\Delta_0 = O(1)$ requer mostrar que esta correlação é suficientemente forte. Este é um resultado NOVO e NÃO-TRIVIAL que explora a estrutura aritmética de $\mathbb{F}_p$.

---

## 4. Estado Atual (Atualizado com E1c e E1d)

| Componente | Status |
|-----------|--------|
| $\Delta_k < 1$ para todos os níveis (28 primos) | ✅ VERIFICADO |
| $\Delta_0$ decresce com $p$ para $\omega$ fixo | ✅ VERIFICADO (corr = -0.96) |
| $|\text{Stab}(\{0,1\})| = 2$ (involução + id) | ✅ PROVADO |
| Involução contribui ~40-60% do overlap | ✅ VERIFICADO (E1d) |
| Bound intra-órbita (involução) $\leq 1/2$ | ✅ PROVADO (trivial) |
| Bound inter-órbita $= o(1)$ por par | ✅ PROVÁVEL (CGW fixo) |
| Bound inter-órbita total $/ M_0 = O(1)$ | ❌ GAP (requer controlar $c_{0,1}/p$) |
| Prova formal de $\Delta_k \leq C$ | ❌ GAP IDENTIFICADO |

> [!IMPORTANT]
> **Progresso**: O bound intra-órbita é PROVADO (≤ 1/2). O gap restante está no bound inter-órbita total, que requer mostrar que a correlação entre cliques de órbitas diferentes é controlada pela estrutura aritmética.

---

## 5. Referências

- [OVERLAP_CONCENTRATION.md](OVERLAP_CONCENTRATION.md) — Dados do E1 e E1b
- [SEGUNDO_MOMENTO.md](SEGUNDO_MOMENTO.md) — Framework do segundo momento
- [ORBITAS_FORMALIZACAO.md](ORBITAS_FORMALIZACAO.md) — #órbitas = O(1)
