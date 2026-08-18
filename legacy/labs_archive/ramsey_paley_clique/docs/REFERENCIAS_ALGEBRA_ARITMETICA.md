# 📚 Referências: Álgebra Aritmética de Cliques

> Referências bibliográficas para o framework Pascal × Combinádico × Grafos e a migração para fórmulas matemáticas puras.
> Organizadas por tema. Anotadas com relevância para o lab.

---

## A. Fundamentos

| # | Referência | Relevância para o Lab |
|---|-----------|----------------------|
| A1 | **D.H. Lehmer** (1964). "The machine tools of combinatorics." In *Applied Combinatorial Mathematics*, ed. E.F. Beckenbach, Wiley. | Introduziu o **sistema numérico combinatorial** (combinadic). Pilar do framework: bijeção inteiros ↔ $k$-subconjuntos. |
| A2 | **R.E.A.C. Paley** (1933). "On orthogonal matrices." *J. Math. Phys.*, 12, 311–320. | Construção original dos **grafos de Paley** via resíduos quadráticos. O grafo de estudo $P_{29}$. |
| A3 | **D. Cvetković, M. Doob, H. Sachs** (1980). *Spectra of Graphs: Theory and Applications*. Academic Press. | Fundamentos da **teoria espectral de grafos**: $\text{tr}(A^k) = \sum \lambda_i^k$. |
| A4 | **C. Godsil, G. Royle** (2001). *Algebraic Graph Theory*. Springer. | Grafos fortemente regulares, eigenvalues de Paley. Referência moderna. |

---

## B. Contagem de Cliques em Grafos de Paley

| # | Referência | Relevância para o Lab |
|---|-----------|----------------------|
| B1 | **R.J. Evans, J.R. Pulham, J. Sheehan** (1981). "On the number of complete subgraphs contained in certain graphs." *J. Comb. Theory B*, 30(3), 364–371. | ⭐ **Referência-chave.** Fórmula fechada para $c_4$ em $P_p$ usando somas de caracteres e $p = a^2 + b^2$. Reproduzir esta fórmula é prioridade alta. |
| B2 | **R.L. Graham, J.H. Spencer** (1971). "A constructive solution to a tournament problem." *Canadian Math. Bull.*, 14, 45–48. | Propriedades de Ramsey de Paley. $P_{17}$ prova $R(4,4) = 18$. |
| B3 | **B. Bollobás, A. Thomason** (1981). "Graphs which contain all small graphs." *European J. Comb.*, 2, 13–15. | Universalidade: Paley contém todos os grafos pequenos como subgrafos induzidos. |
| B4 | **B. Hanson, G. Petridis** (2021). "Refined bounds on the clique number of Paley graphs." *Bull. London Math. Soc.* | Estado da arte: $\omega(P_p) \leq \sqrt{p/2}(1+o(1))$. Método de Stepanov. |
| B5 | **M. Dawsey, D. McCarthy** (~2021). "Subgraphs of generalized Paley graphs." arXiv. | Extensão: contagem de $K_3$ e $K_4$ em Paley generalizados $G_k(q)$ via **funções hipergeométricas sobre corpos finitos**. Fronteira atual. |

---

## C. Bounds Espectrais e Métodos Algébricos

| # | Referência | Relevância para o Lab |
|---|-----------|----------------------|
| C1 | **A.J. Hoffman** (1970). "On eigenvalues and colorings of graphs." In *Graph Theory and its Applications*, Academic Press. | **Hoffman bound**: $\omega \leq 1 - \lambda_1/\lambda_n$. Nosso bound $\omega \leq 5.39$ para $P_{29}$. |
| C2 | **L. Lovász** (1979). "On the Shannon capacity of a graph." *IEEE Trans. Inform. Theory*, 25, 1–7. | **Theta de Lovász** $\vartheta(G)$: bound via SDP. Extensão potencial do framework. |
| C3 | **W.H. Haemers** (1995). "Interlacing eigenvalues and graphs." *Lin. Alg. Appl.*, 226–228, 593–616. | Interlacing para bounds em subgrafos. Ferramenta complementar. |

---

## D. Topologia Combinatória

| # | Referência | Relevância para o Lab |
|---|-----------|----------------------|
| D1 | **J. Jonsson** (2008). *Simplicial Complexes of Graphs*. Springer LNM 1928. | **Clique complex** $\Delta(G)$: formalismo para vetores $\chi_k$ por nível. |
| D2 | **R. Stanley** (1996). *Combinatorics and Commutative Algebra*. 2nd ed., Birkhäuser. | **Anéis de Stanley-Reisner**: $C(t)$ como f-vector do clique complex. |

---

## E. Somas de Caracteres e Teoria de Números

| # | Referência | Relevância para o Lab |
|---|-----------|----------------------|
| E1 | **B. Berndt, R. Evans, K. Williams** (1998). *Gauss and Jacobi Sums*. Wiley. | Tratamento definitivo de somas de Gauss/Jacobi. Ferramentas para avaliar $c_4$. |
| E2 | **W. Schmidt** (1976). *Equations over Finite Fields*. Springer LNM 536. | Teorema de Weil, bounds para somas de caracteres sobre curvas. |
| E3 | **A. Weil** (1948). "Sur les courbes algébriques et les variétés qui s'en déduisent." *Actualités Sci. Ind.* 1041. | Bound $|\sum \chi(f(x))| \leq (d-1)\sqrt{q}$. Justifica somas residuais em $c_4$. |

---

## F. Mapa de Originalidade

### Contribuições do Lab (síntese original, NÃO encontradas na literatura)

1. **Framework "Pascal = Espaço, Combinádico = Endereço, Grafo = Filtro"** — metáfora e estrutura conceitual unificada
2. **Vetores $\chi_k$ indexados por combinádico com cascata hierárquica** — exposição explícita da dependência entre níveis
3. **Pipeline operacional `idx → decode → Legendre → resposta`** — cadeia de fórmulas como sistema computacional
4. **Tabela de rarefação** ($50\% \to 11\% \to 0.86\% \to 0\%$) — visualização da filtragem por nível

### Resultados conhecidos utilizados

- Todas as fórmulas ($c_2, c_3, c_4$, eigenvalues, bounds)
- Sistema combinádico, clique complex, somas de caracteres

> **Classificação:** Contribuição de **exposição/síntese**. Publicável como *expository paper* em *Amer. Math. Monthly*, *Math. Magazine*, ou *Expositiones Mathematicae*.

---

*Compilado em 21/05/2026.*
