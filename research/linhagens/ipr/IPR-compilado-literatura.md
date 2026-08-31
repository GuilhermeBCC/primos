---
id: IPR-compilado-literatura
tipo_documento: sintese.revisao_narrativa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md`
> - **digest da origem:** `646498084c282ef2…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Compilado de Literatura — Inevitabilidade Estrutural: Primos e Ramsey

> Autor: Guilherme Farias Lima
> Data: 07 Jun 2026
> Nível: Referência bibliográfica (pesquisa realizada por 3 agentes em paralelo)

---

## 1. Pontes Diretas entre Primos e Teoria de Ramsey

### 1.1 Teorema de Green-Tao (2008) — A Ponte Central

**Enunciado:** Os primos contêm progressões aritméticas arbitrariamente longas.

**Significância:** O teorema de Szemerédi garante PAs em conjuntos com densidade positiva, mas os primos têm densidade zero (π(N)/N ~ 1/ln N → 0). Green-Tao inventaram o **princípio de transferência**: primos são "densos" dentro de um superset pseudoaleatório, permitindo transferir garantias tipo-Szemerédi.

**Técnicas:** Combina combinatória aditiva (normas de Gowers), teoria analítica dos números (crivos), teoria ergódica (Furstenberg) e análise de Fourier de ordem superior.

**Ref:** Green, B. & Tao, T. "The primes contain arbitrarily long arithmetic progressions." *Annals of Mathematics*, 167(2), 481–547 (2008). arXiv: math/0404188.

### 1.2 Teorema de Szemerédi (1975) — Fundação Densa

**Enunciado:** Qualquer subconjunto dos inteiros com densidade superior positiva contém PAs arbitrariamente longas.

**5 provas diferentes:**
| Prova | Autor | Método |
|-------|-------|--------|
| Original | Szemerédi (1975) | Combinatória (Lema de Regularidade) |
| Ergódica | Furstenberg (1977) | Recorrência múltipla |
| Analítica | Gowers (2001) | Normas de Gowers |
| Hipergrafos | Rödl et al. | Regularidade de hipergrafos |
| Simplificada | Conlon-Fox-Zhao (2015) | Transferência relativa |

**Ref:** Szemerédi, E. *Acta Arithmetica*, 27, 199–245 (1975).

### 1.3 Teorema de Schur (1916) — A Ponte Original

**Enunciado:** Para qualquer c, existe S(c) tal que qualquer partição de {1,...,S(c)} em c partes contém x,y,z na mesma parte com x+y=z.

**Números conhecidos:** S(1)=2, S(2)=5, S(3)=14, S(4)=45, S(5)=161.

**Conexão com primos:** Schur desenvolveu isto para provar que x^n + y^n ≡ z^n (mod p) tem soluções não-triviais para p grande. Relação: S(n) ≤ R_n(3) − 2.

### 1.4 Teorema de Rado (1933) — Unificação

**Enunciado:** Sistema Ax = 0 é partition regular sse A satisfaz a condição de colunas.

Generaliza Schur e van der Waerden. Extensões recentes mostram transferência para primos deslocados.

### 1.5 Van der Waerden (1927) e Primos

**Resultado notável (Alpoge, 2015):** Infinitude dos primos derivada do teorema de van der Waerden + TFA. Fecha o ciclo: Ramsey implica primos, e primos herdam Ramsey.

### 1.6 Tao-Ziegler (2008) — Progressões Polinomiais

**Enunciado:** Para polinômios P₁,...,Pₖ com Pᵢ(0)=0, existem infinitos (x,m) com x+P₁(m),...,x+Pₖ(m) todos primos.

**Ref:** Tao, T. & Ziegler, T. *Acta Mathematica*, 201(2), 213–305 (2008).

---

## 2. Oito Noções de "Primalidade" em Grafos

### 2.1 Decomposição Modular (Gallai, 1967)

Módulo M: todo vértice fora de M é adjacente a todos ou nenhum em M. Grafo primo = sem módulos não-triviais. Decomposição única (paralelo/série/primo). Análogo ao TFA. Cografos (P₄-free) = sem nós primos.

**Refs:** Gallai (1967), Tedder-Corneil-Habib-Paul (2008).

### 2.2 Fatoração Cartesiana (Sabidussi-Vizing, 1960/1963)

Teorema de Sabidussi-Vizing: fatoração prima única sob produto Cartesiano □. Cancelamento: G□K ≅ H□K ⟹ G ≅ H. Computável em tempo linear.

### 2.3 Função Zeta de Ihara (1966)

ζ_G(u) = ∏_p (1 - u^{L(p)})^{-1}, onde p = geodésicas fechadas primas. PNT para grafos: π_G(m) ~ R^{-m}/m. Grafos de Ramanujan = análogo da Hipótese de Riemann.

**Refs:** Ihara (1966), Bass (1992), Stark-Terras (1996, 2000).

### 2.4 Grafo de Coprimalidade

Vértices {1,...,n}, aresta sse gcd=1. Clique máxima = {1} ∪ {primos ≤ n}. Número de clique = π(n)+1.

### 2.5 Rotulação Prima

Conjectura de Entringer (~1980): toda árvore é prima. ABERTA. Haxell-Pikhurko-Taraz (2011): árvores grandes são primas.

### 2.6 Gruenberg-Kegel

Vértices = divisores primos de |G|. Aresta p—q sse G tem elemento de ordem pq. Usado para reconhecer grupos simples.

### 2.7 Cores de Grafos

Core = menor grafo homomorficamente equivalente. Objetos irredutíveis na categoria de grafos.

### 2.8 Robertson-Seymour (1983–2004)

Grafos são WQO por menores. Famílias fechadas por menores = finitas obstruções proibidas. Generaliza Kuratowski.

---

## 3. Princípios Unificadores

### 3.1 Dicotomia Estrutura/Aleatoriedade (Tao, 2006)

Todo objeto matemático complexo se decompõe em componente estruturada + pseudoaleatória. Não existe terra de ninguém. Aplicação: prova de Green-Tao decompõe primos em partes.

**Ref:** Tao, T. arXiv:math/0512114 (2006).

### 3.2 Correspondência de Furstenberg (1977)

Traduziu Szemerédi para teoria ergódica: conjuntos densos ↔ conjuntos mensuráveis, PAs ↔ recorrência múltipla. Inevitabilidade combinatória = recorrência dinâmica.

**Ref:** Furstenberg, H. *Recurrence in Ergodic Theory and Combinatorial Number Theory* (Princeton, 1981).

### 3.3 Well-Quasi-Ordering

Higman (strings), Kruskal (árvores), Robertson-Seymour (grafos). Coleções infinitas não podem evitar relações hierárquicas. Análogo de ordem parcial ao princípio de Ramsey.

### 3.4 Primalidade Categórica

Objetos irredutíveis e primos em categorias. Birkhoff: toda álgebra é produto subdireto de subdirectamente irredutíveis. Krull-Schmidt: unicidade em categorias "boas".

### 3.5 Hales-Jewett (1963)

Coração da teoria de Ramsey: em hipercubos de dimensão alta, linhas combinatoriais monocromáticas são inevitáveis. Opera sem aritmética — inevitabilidade pura.

---

## 4. Hierarquia de Inevitabilidade

```
Nível 5: Green-Tao (2004/2008) — Inevitabilidade em conjuntos ESPARSOS
Nível 4: Szemerédi (1975) — Inevitabilidade por DENSIDADE
Nível 3: Van der Waerden (1927) / Rado (1933) — Inevitabilidade por PARTIÇÃO
Nível 2: Schur (1916) / Ramsey (1930) — Inevitabilidade em COLORAÇÕES
Nível 1: Princípio da Casa dos Pombos — Inevitabilidade ELEMENTAR
```

---

## 5. Referências Completas (Cronológicas)

### Clássicos (1916–1967)
1. Schur, I. (1916). "Über die Kongruenz x^m + y^m ≡ z^m (mod p)."
2. Van der Waerden, B.L. (1927). "Beweis einer Baudetschen Vermutung."
3. Ramsey, F.P. (1930). "On a Problem of Formal Logic."
4. Rado, R. (1933). "Studien zur Kombinatorik." *Math. Zeitschrift*.
5. Birkhoff, G. (1944). "Subdirect unions in universal algebra." *Bull. AMS*.
6. Higman, G. (1952). "Ordering by divisibility in abstract algebras."
7. Sabidussi, G. (1960). Fatoração prima de grafos.
8. Kruskal, J.B. (1960). "Well-quasi-ordering, the Tree Theorem."
9. Hales, A.W. & Jewett, R.I. (1963). "Regularity and positional games." *Trans. AMS*.
10. Vizing, V.G. (1963). Fatoração prima (independente de Sabidussi).
11. Ihara, Y. (1966). Função zeta para grafos regulares.
12. Gallai, T. (1967). Decomposição modular de grafos.

### Era Moderna (1975–2000)
13. Szemerédi, E. (1975). *Acta Arithmetica*, 27, 199–245.
14. Furstenberg, H. (1977). *J. d'Analyse Math.*, 31, 204–256.
15. Williams, J.S. (1981). Grafo primo de um grupo.
16. Tout, A., Dabboucy, A., Howalla, K. (1982). Rotulação prima.
17. Robertson, N. & Seymour, P.D. (1983–2004). Graph Minors I–XXIII.
18. Bass, H. (1992). Zeta de Ihara generalizada.
19. Furstenberg, H. & Katznelson, Y. (1991). Density Hales-Jewett.
20. Bergelson, V. & Leibman, A. (1996). Szemerédi polinomial.
21. Stark, H. & Terras, A. (1996, 2000). Surveys zeta de Ihara.

### Século XXI
22. Gowers, W.T. (2001). "A new proof of Szemerédi's theorem." *GAFA*.
23. Hell, P. & Nešetřil, J. (2004). *Graphs and Homomorphisms*.
24. Green, B. & Tao, T. (2008). *Annals of Mathematics*, 167(2), 481–547.
25. Tao, T. (2006). arXiv:math/0512114.
26. Tao, T. & Vu, V. (2006). *Additive Combinatorics* (Cambridge).
27. Tao, T. & Ziegler, T. (2008). *Acta Math.*, 201(2), 213–305.
28. Tedder, M. et al. (2008). O(n+m) modular decomposition.
29. Haxell, P., Pikhurko, O. & Taraz, A. (2011). Árvores grandes são primas.
30. Polymath (2012). Density Hales-Jewett (combinatorial).
31. Green, B., Tao, T. & Ziegler, T. (~2012). Conjectura inversa Gowers.
32. Conlon, D., Fox, J. & Zhao, Y. (2015). *GAFA*, 25(3), 733–762.
33. Alpoge, L. (2015). Infinitude dos primos via van der Waerden.
34. Shitov, Y. (2019). Refutação de Hedetniemi. *Annals of Math.*
35. Gallian, J.A. (2024). "Dynamic Survey of Graph Labeling." #DS6.

### Livros de Referência
- Graham, R., Rothschild, B. & Spencer, J. *Ramsey Theory* (Wiley, 1990).
- Imrich, W. & Klavžar, S. *Product Graphs* (Wiley, 2000).
- Landman, B. & Robertson, A. *Ramsey Theory on the Integers* (AMS, 2004).
- Tao, T. *Structure and Randomness* (AMS, 2008).
- Diestel, R. *Graph Theory* (Springer, 5th ed.).
- Mac Lane, S. *Categories for the Working Mathematician* (Springer, 1971).
- Burris, S. & Sankappanavar, H.P. *A Course in Universal Algebra* (Springer, 1981).
- Lubotzky, A., Phillips, R. & Sarnak, P. (1988). Ramanujan graphs.
