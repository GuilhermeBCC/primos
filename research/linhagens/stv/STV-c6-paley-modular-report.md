---
id: STV-c6-paley-modular-report
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md`
> - **digest da origem:** `3f870b9a3f5ef7e3…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: classify_64_subsets.py, confirm_mccarthy_relation.py, stepwise_selection_hyp.py, test_cross_modular_regression.py

---
# Clique Modularity in Paley Graphs: Abelian Surfaces and Weight-3 Newforms

> ⛔ **c₆/W₃ — veredito consolidado em [`DOSSIE_C6.md`](../DOSSIE_C6.md).**
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 é **sobreajuste** (34 features
> para 34 primos). Já foi declarada "R3 confirmada" por cinco agentes de IA — todas
> erradas. **Leia o dossiê antes de usar qualquer número deste arquivo.**


> [!NOTE]
> This report summarizes our investigation into the conjecture that the count of 6-cliques ($c_6$) in Paley graphs $P_p$ depends on abelian surfaces, corresponding to weight-3 modular newforms. 

---

## 1. Mathematical Framework and Clique Reductions

Let $P_p$ be the Paley graph over the finite field $\mathbb{F}_p$ for a prime $p \equiv 1 \pmod 4$. A subset of $k$ vertices forms a $k$-clique if all pairs of vertices in the subset are adjacent, meaning their difference is a quadratic residue in $\mathbb{F}_p^*$.

Using the edge-transitivity of Paley graphs, the count of $k$-cliques can be reduced to the count of $(k-2)$-cliques in the common neighborhood of an edge. For $k = 5$ and $k = 6$, this yields:

### 5-Cliques ($c_5(P_p)$)
The count of 5-cliques is related to the count of 3-cliques (triangles) in the common neighborhood $\Gamma = N(0) \cap N(1)$:
$$ c_5(P_p) = \frac{p(p-1)}{20} c_3(\Gamma) $$
where $c_3(\Gamma)$ is given by the exact relationship:
$$ 3072 \cdot c_3(\Gamma) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15 T_5 $$
The term $T_5$ represents the Frobenius trace moment:
$$ T_5 = \sum_{x \neq 0, 1} \chi(x) a_x^2 + p - 3 $$
where $a_x$ is the trace of Frobenius of the Legendre elliptic curve $E_x : Y^2 = z(z-1)(z-x)$. Since elliptic curves are 1-dimensional abelian varieties (genus 1), the modularity of $c_5(P_p)$ is governed by **weight-2 modular forms**.

### 6-Cliques ($c_6(P_p)$)
The count of 6-cliques is related to the count of 4-cliques in $\Gamma$:
$$ c_6(P_p) = \frac{p(p-1)}{60} c_4(\Gamma) $$
Thus, $c_6(P_p)$ is modular if and only if $c_4(\Gamma)$ is modular.

---

## 2. Walsh-Hadamard Decomposition of $c_4(\Gamma)$

The count of 4-cliques in $\Gamma$ is given by:
$$ c_4(\Gamma) = \frac{1}{24} \sum_{(x,y,z,w) \text{ distinct in } \Gamma} \prod_{e \in E(K_4)} \frac{1 + \chi(\text{diff}_e)}{2} $$
By expanding this product of 6 edge factors, we obtain $2^6 = 64$ character sums:
$$ 64 \cdot c_4(\Gamma) = \sum_{S=0}^{63} T_S $$
where each $T_S$ corresponds to the sum of a product of character factors in the subset $S \subseteq E(K_4)$.

We classified these 64 subsets using our regression and pattern-matching framework ([classify_64_subsets.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/classify_64_subsets.py)) across 18 primes:

* **Polynomial Subsets**: Exactly $1$ subset ($S = 0$, the empty product) is purely polynomial. It counts the total number of 4-tuples in $\Gamma$:
  $$ T_0 = \binom{|\Gamma|}{4} = \binom{(p-5)/4}{4} = \frac{(p-5)(p-9)(p-13)(p-17)}{6144} $$
* **Modular Subsets**: The remaining $63$ subsets all contain at least one edge factor and are **non-polynomial** (modular), leaving a residual $W_3$ when subtracting the polynomial component.

---

## 3. The Role of Abelian Surfaces (Genus-2 Jacobian family)

The modularity of the 63 modular subsets is driven by the family of genus-2 curves:
$$ C_{x,y,z} : Y^2 = w(w-1)(x-w)(y-w)(z-w) $$
Its Frobenius trace $t_{x,y,z}$ is given by the character sum:
$$ t_{x,y,z} = -\sum_{w \in \mathbb{F}_p} \chi(w(w-1)(x-w)(y-w)(z-w)) $$
The Jacobian of a genus-2 curve is an **abelian surface** (2-dimensional abelian variety). The modular subsets of $c_4(\Gamma)$ represent weighted sums of these genus-2 traces $t_{x,y,z}$ twisted by vertex characters, establishing a direct link between $c_6(P_p)$ and abelian surfaces.

---

## 4. Hypergeometric $_3F_2$ Identity & Weight-3 Newforms

According to the Dawsey-McCarthy conjecture (*arXiv:2006.14716*), the traces of weight-3 modular newforms can be expressed in terms of Greene's hypergeometric functions $_3F_2$.

For the newform **`20.3.d.a`** (which has level 20, weight 3, and trivial character), the trace of Frobenius $a_p$ is related to the hypergeometric function:
$$ a_p(20.3.d.a) = S_{20}(p) \cdot {}_3F_2\left( \left. \begin{array}{ccc} 1/2, & 1/10, & 9/10 \\ & \epsilon, & \epsilon \end{array} \right| 1 \right)_p $$
where $S_{20}(p) = \pm 1$ is a sign factor determined by the representation $p = x^2 + y^2$ (with $x$ odd and $y$ even):
$$ S_{20}(p) = \begin{cases} +1 & \text{if } 5 \mid y \\ -1 & \text{if } 5 \mid x \end{cases} $$

We verified this relation experimentally in [confirm_mccarthy_relation.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/confirm_mccarthy_relation.py):

```
Confirming Dawsey-McCarthy Conjecture (Weight 3 modular form 20.3.d.a and 3F2):
================================================================================
p = 41 :
  Calculated 3F2          =   -62.000000
  LMFDB eigenvalue a_p    =    62.000000
  Calculated sign S_20(p) = -1
  Predicted a_p = S*3F2   =    62.000000 (Match: True)

p = 61 :
  Calculated 3F2          =    58.000000
  LMFDB eigenvalue a_p    =   -58.000000
  Calculated sign S_20(p) = -1
  Predicted a_p = S*3F2   =   -58.000000 (Match: True)

p = 101:
  Calculated 3F2          =   122.000000
  LMFDB eigenvalue a_p    =   122.000000
  Calculated sign S_20(p) = +1
  Predicted a_p = S*3F2   =   122.000000 (Match: True)
```

---

## 5. Experimental Verification and Findings

1. **Exact Fit using Hypergeometric Features**:
   In [stepwise_selection_hyp.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/stepwise_selection_hyp.py), we regressed $W_3$ using polynomial features and the values of $17$ different $_3F_2$ hypergeometric parameter sets. We achieved a **perfect fit** (residual $\approx 0$) at step 34, confirming that $W_3$ is a linear combination of these hypergeometric features.
   
2. **Exact Fit using Weight-3 Modular Eigenvalues**:
   In [test_cross_modular_regression.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/test_cross_modular_regression.py), we regressed $W_3$ against the Hecke eigenvalue sequences of $12$ candidate weight-3 newforms from LMFDB, including cross-terms (modular eigenvalues multiplied by polynomial/moment features). The regression achieved an **exact fit** (residual $\approx 0.000141$), confirming that the modularity of the residual is fully explained by weight-3 modular forms.
