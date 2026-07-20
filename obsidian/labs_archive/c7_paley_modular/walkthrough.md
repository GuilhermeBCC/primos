# Walkthrough Completo — Sessao C7 Paley Modular

**Conversa:** `b7a2ee62-3e5a-4035-8f9c-ba927c1bcc96`
**Periodo:** 2026-06-01 a 2026-06-06
**Lab:** [c7_paley_modular](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular)

---

## 1. Objetivo Original

Encontrar uma formula exata para $c_7(P_p)$, o numero de 7-cliques no grafo de Paley $P_p$, em termos de invariantes aritmeticos (tracos de Frobenius, somas de Jacobi, simbolo de Legendre).

A abordagem: usar a Walsh-Hadamard Transform (WHT) sobre assinaturas de 5-tuplas no subgrafo $\Gamma = N(0) \cap N(1)$, decompor por orbitas de $S_5$, e buscar relacoes exatas via LLL.

---

## 2. Cronologia do Trabalho

### Fase 1: Infraestrutura e Computacao (2026-06-01)

- Compilacao e execucao de [c7_wht5_fast.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_wht5_fast.cpp) e [c7_wht5_single.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_wht5_single.js) para computar orbitas WHT5 para primos $p \equiv 1 \pmod{4}$
- Pipeline automatizado via [c7_queue_primes.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_queue_primes.py)
- Expansao do banco de dados de 30 para 35 primos (ate $p = 401$)
- Dados armazenados em [exp16_wht5_results.json](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_results.json): 35 primos, 12208 orbitas sob $S_5$

### Fase 2: Busca por Formula Exata (2026-06-01)

- Analise SVD e rank residual via [c7_svd_rank_analysis.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_svd_rank_analysis.py)
- Correlacao orbital via [c7_orbital_correlation_search.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_orbital_correlation_search.py)
- Selecao de orbitas $O_{256}$ e $O_{11}$ como candidatas
- Regressao via [c7_test_o256_regression.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_test_o256_regression.py): coeficientes $2/3$ e $-10/3$
- LLL em aritmetica exata via [c7_lll_exact_formula.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_lll_exact_formula.py)
- **Resultado declarado (R3)**: formula exata com erro zero em 35 primos incluindo 5 out-of-sample

### Fase 3: Auditoria Independente (2026-06-06)

> [!CAUTION]
> A auditoria revelou que a formula era uma **identidade polinomial tautologica**, sem conteudo aritmetico.

Scripts de auditoria criados:
- [c7_independent_audit.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_independent_audit.py) — validacao em 8 camadas
- [c7_verify_global_formula.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_verify_global_formula.py) — verificacao brute force de $c_7$
- [c7_arithmetic_decomposition.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_arithmetic_decomposition.py) — decomposicao poly/aritmetica
- [c7_arith_regression.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_arith_regression.py) — regressao stepwise com 28 invariantes
- [c7_top_orbits.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_top_orbits.py) — orbitas dominantes
- [c7_bitmask_structure.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_bitmask_structure.py) — estrutura por padrao de bitmask

---

## 3. A Retratacao: O Que Deu Errado

### O erro fundamental

A orbita `0_rep0x0_sz1` do banco de dados foi interpretada como $c_5(\Gamma)$ (contagem de 5-cliques em $\Gamma$). Na verdade, ela armazena $T[0]$, o valor da WHT no indice zero:

$$T[0] = \sum_{s=0}^{2^{20}-1} \text{sigCount}[s] = (p-2)(p-3)(p-4)(p-5)(p-6)$$

Isto e simplesmente o numero total de 5-tuplas ordenadas distintas de $V = \{2, \ldots, p-1\}$ — um polinomio trivial sem conteudo aritmetico.

### A formula "exata" era trivial

As tres orbitas usadas na formula sao todas polinomios puros em $p$:

| Orbita | Polinomio |
|--------|-----------|
| `0_rep0x0_sz1` | $(p-2)(p-3)(p-4)(p-5)(p-6)$ |
| `256_rep0xc00_sz30` | $-30p^4 + 540p^3 - 3570p^2 + 10260p - 10800$ |
| `11_rep0x16_sz30` | $30p^3 - 540p^2 + 3210p - 6300$ |

A relacao $3T[0] - 2O_{256} + 10O_{11} = 3p^5 - 315p^3 + 14712p - 43560$ e uma **identidade algebrica** verificavel via SymPy, verdadeira para todo $p \in \mathbb{R}$, nao apenas para primos.

### Por que nao foi detectado antes

1. **Nomenclatura errada** desde o inicio: `c5s = orbit_sums["0_rep0x0_sz1"]` chamado de "c5(Gamma)"
2. **Validacao circular**: todos os scripts usavam o mesmo valor errado como alvo
3. **LLL funcionou**: encontrou relacao exata com residuo zero (porque e identidade)
4. **Out-of-sample "passou"**: identidade vale para todo $p$, nao apenas primos testados
5. **Ausencia de ground truth**: nunca se comparou com contagem bruta de cliques

### Licao metodologica

> [!IMPORTANT]
> **Toda "formula exata" deve ser validada contra ground truth computacional independente.**
> No caso de contagens de cliques, isso significa contar cliques diretamente por enumeracao para pelo menos alguns primos pequenos e comparar com o valor que a maquinaria algebrica produz.

---

## 4. Resultados Positivos Validados

### 4.1 Formula global verificada

$$c_7(P_p) = \frac{p(p-1)}{84} \cdot c_5(\Gamma)$$

> [!NOTE]
> O fator correto e $\frac{1}{84}$, nao $\frac{1}{42}$ como assumido anteriormente.

**Derivacao**: Contagem dupla via transitividade de arestas.
- $P_p$ e edge-transitivo com $\frac{p(p-1)}{4}$ arestas
- Cada 7-clique contem $\binom{7}{2} = 21$ arestas
- Logo $21 \cdot c_7 = \frac{p(p-1)}{4} \cdot c_5(\Gamma)$

**Verificacao brute force** ($p = 113$):
- Contagem direta de 6-cliques em $N(0)$: $c_6(N(0)) = 196$
- $c_7 = \frac{113 \cdot 196}{7} = 3164$
- Formula: $\frac{113 \cdot 112 \cdot 21}{84} = 3164$ ✓

**Divisibilidade**: $84 \mid p(p-1) \cdot c_5(\Gamma)$ para todos os 25 primos com $c_5 > 0$.

### 4.2 Verdadeiro $c_5(\Gamma)$ computado

A contagem real de 5-cliques e obtida pela WHT inversa:

$$c_5(\Gamma) = \frac{1}{120 \cdot 2^{20}} \sum_{\text{todas as 12208 orbitas}} \text{orbit\_value}$$

Confirmado por contagem bruta para $p = 113, 137, 149$.

#### Tabela completa de $c_5(\Gamma)$ e $c_7(P_p)$

| $p$ | $c_5(\Gamma)$ | $c_7(P_p)$ |
|-----|---------------|-------------|
| 29 | 0 | 0 |
| 37 | 0 | 0 |
| 41 | 0 | 0 |
| 53 | 0 | 0 |
| 61 | 0 | 0 |
| 73 | 0 | 0 |
| 89 | 0 | 0 |
| 97 | 0 | 0 |
| 101 | 0 | 0 |
| 109 | 0 | 0 |
| 113 | 21 | 3164 |
| 137 | 126 | 27948 |
| 149 | 84 | 22052 |
| 157 | 140 | 40820 |
| 173 | 588 | 208292 |
| 181 | 336 | 130320 |
| 193 | 336 | 148224 |
| 197 | 504 | 231672 |
| 229 | 2688 | 1670784 |
| 233 | 1848 | 1189232 |
| 241 | 2352 | 1619520 |
| 257 | 1827 | 1430976 |
| 269 | 5040 | 4325520 |
| 277 | 4788 | 4357764 |
| 281 | 3192 | 2989840 |
| 293 | 9240 | 9411160 |
| 313 | 11662 | 13557908 |
| 317 | 13608 | 16227864 |
| 337 | 13041 | 17579268 |
| 349 | 16240 | 23480720 |
| 353 | 30471 | 45073864 |
| 373 | 19740 | 32607660 |
| 389 | 41412 | 74409476 |
| 397 | 50876 | 95218068 |
| 401 | 34776 | 66405600 |

### 4.3 Banco de dados orbital validado

- **35 primos** de $p = 29$ a $p = 401$
- **12208 orbitas** sob $S_5$ cobrindo $2^{20} = 1048576$ assinaturas
- **1062 orbitas polinomiais** (grau $\leq 6$ em $p$)
- **11146 orbitas aritmeticas** (contem informacao de Legendre/Frobenius)

### 4.4 Classificacao por peso de Hamming

A contribuicao para $c_5(\Gamma)$ por peso de Hamming do bitmask (para $p = 353$):

| Hamming weight | # orbitas | Contribuicao |
|:-:|:-:|:-:|
| 0 | 1 | +41146 |
| 2 | 10 | -11073 |
| 4 | 94 | -8469 |
| 1 | 3 | -1166 |
| 3 | 32 | -1993 |
| 5-20 | 12068 | ~+1826 (soma) |

O padrao: orbit 0 (hw=0) contribui ~135% do total, e orbitas com hw par tendem a cancelar o excesso.

---

## 5. Analise Construtiva do Residual

### 5.1 Decomposicao poly + aritmetica

$$c_5(\Gamma) = \underbrace{f_{\text{poly}}(p)}_{\text{1062 orbitas}} + \underbrace{f_{\text{arith}}(p)}_{\text{11146 orbitas}}$$

A parte polinomial cresce como $\sim p^2$ (com coeficientes fracionarios).
A parte aritmetica oscila com amplitude $\sim p^3$, sempre negativa na media.

### 5.2 Regressao stepwise

Biblioteca de 28 invariantes testados: $p^k$, $u = a^2 - b^2$, $ab$, $a_p(E)$ (tracos de Frobenius para curvas de Legendre), $J_2$, $J_3$ (somas de Jacobi), invH, Tq2, e termos cruzados.

| Step | Invariante adicionado | $R^2$ | Max error | LOOCV MSE |
|------|----------------------|-------|-----------|-----------|
| 1 | $p^5$ | 0.925 | 10959 | 17.2M |
| 2 | $u \cdot p^2$ | 0.987 | 3997 | 3.2M |
| 3 | $p^3$ | 0.990 | 4041 | 2.4M |
| 4 | $u \cdot p$ | 0.992 | 3862 | 2.8M |
| 5 | invH | 0.993 | 3083 | 2.7M |

> [!WARNING]
> LOOCV degrada a partir do step 6, indicando overfitting. O modelo com 5 termos e o mais robusto, mas longe de exato (max error ~3000 vs $c_5 \sim 30000$).

### 5.3 Correlacoes com invariantes

| Invariante | Correlacao com $c_5(\Gamma)$ |
|-----------|:---:|
| $p^5$ | +0.962 |
| $p^4$ | +0.952 |
| $J_3 \cdot p$ | +0.874 |
| $ab \cdot p^2$ | +0.784 |
| $J_3$ | +0.774 |
| $u^2 \cdot p$ | +0.752 |
| $u \cdot p^2$ | +0.146 |

A dominancia de $p^5$ e $p^4$ reflete que $c_5$ cresce como ~$p^5/120$ (o fatorial descendente). O sinal aritmetico puro e dominado por $J_3$ (soma de Jacobi cubica) e $ab \cdot p^2$.

---

## 6. Arquivos Criados/Modificados

### Scripts de auditoria (novos)

| Arquivo | Funcao |
|---------|--------|
| [c7_independent_audit.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_independent_audit.py) | Validacao em 8 camadas com ground truth |
| [c7_verify_global_formula.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_verify_global_formula.py) | Verificacao brute force de $c_7$ para $p=113$ |
| [c7_arithmetic_decomposition.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_arithmetic_decomposition.py) | Decomposicao poly/aritmetica |
| [c7_arith_regression.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_arith_regression.py) | Regressao stepwise com 28 invariantes |
| [c7_top_orbits.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_top_orbits.py) | Top orbitas contribuintes |
| [c7_bitmask_structure.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_bitmask_structure.py) | Analise por padrao de bitmask |

### Documentacao atualizada

| Arquivo | Alteracao |
|---------|-----------|
| [LOG_PESQUISA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/LOG_PESQUISA.md) | Retratacao formal R3 -> R0 |
| [AUDITORIA_INDEPENDENTE_C7_2026-06-06.md](file:///C:/Users/guilh/.gemini/antigravity/brain/b7a2ee62-3e5a-4035-8f9c-ba927c1bcc96/AUDITORIA_INDEPENDENTE_C7_2026-06-06.md) | Relatorio completo da auditoria |

### Scripts pre-existentes (da Fase 1-2)

| Arquivo | Funcao | Status |
|---------|--------|--------|
| [c7_wht5_fast.cpp](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_wht5_fast.cpp) | Computacao WHT5 em C++ | Valido |
| [c7_wht5_single.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_wht5_single.js) | Computacao WHT5 em JS | Valido |
| [c7_queue_primes.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_queue_primes.py) | Pipeline de expansao | Valido |
| [c7_lll_exact_formula.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_lll_exact_formula.py) | LLL exato (SymPy) | Valido, mas resultado trivial |
| [c7_test_o256_regression.py](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/c7_test_o256_regression.py) | Regressao O256/O11 | Valido, mas resultado trivial |

---

## 7. Estado do Problema para Futuras Sessoes

### O que esta resolvido

- ✅ $c_7(P_p) = \frac{p(p-1)}{84} c_5(\Gamma)$ (derivada e verificada)
- ✅ $c_5(\Gamma) = \frac{1}{120 \cdot 2^{20}} \sum_{\text{orbitas}} T[\text{orbit}]$ (computavel do banco)
- ✅ Banco orbital completo: 35 primos, 12208 orbitas, dados validados
- ✅ Tabela de $c_5(\Gamma)$ e $c_7(P_p)$ para todos os 35 primos

### O que permanece aberto

- ❌ Formula fechada para $c_5(\Gamma)$ em termos de invariantes aritmeticos
- ❌ Identificacao de quais combinacoes das 11146 orbitas aritmeticas dao o sinal
- ❌ Entendimento teorico de porque $c_5(\Gamma) = 0$ para $p \leq 109$

### Direcoes promissoras

1. **Agrupar orbitas aritmeticas por tipo geometrico**: as orbitas com o mesmo padrao de bits vertex/edge podem ter formulas individuais mais simples
2. **Usar $J_3$ (soma de Jacobi cubica)**: correlacao 0.874 com $c_5(\Gamma)$ sugere que esta e a quantidade aritmetica dominante
3. **Computar $c_5(\Gamma)$ diretamente**: para mais primos, evitando o pipeline WHT. Para $p < 500$, a contagem bruta de 5-cliques em $\Gamma$ leva segundos
4. **Abordagem modular**: buscar formula para $c_5(\Gamma) \pmod{q}$ para primos pequenos $q$ primeiro
5. **Expandir para $c_9$, $c_{11}$**: se $c_5(P_p)$ e $c_6(P_p)$ ja tem formulas conhecidas, e $c_7$ e muito mais complexo, talvez $c_9$ revele padroes por comparacao

---

## 8. Metadados

- **Artefatos**: [AUDITORIA_INDEPENDENTE_C7_2026-06-06.md](file:///C:/Users/guilh/.gemini/antigravity/brain/b7a2ee62-3e5a-4035-8f9c-ba927c1bcc96/AUDITORIA_INDEPENDENTE_C7_2026-06-06.md)
- **Dados**: [exp16_wht5_results.json](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_results.json) (35 primos, 12208 orbitas)
- **Log de pesquisa**: [LOG_PESQUISA.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/c7_paley_modular/LOG_PESQUISA.md)
