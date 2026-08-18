# Ponte: Curvas Elípticas ↔ Cliques em Grafos de Paley

> **Data**: 24/05/2026  
> **Status**: Conexões identificadas, implementação pendente

---

## A Descoberta que une os dois labs

A fórmula para $c_5$ no grafo de Paley contém o termo:

$$T_5 = \sum_{x \in \mathbb{F}_p \setminus \{0,1\}} \chi(x) \cdot a_x^2 + (p-3)$$

onde $a_x$ é o **traço de Frobenius** da curva de Legendre $E_x: Y^2 = z(z-1)(z-x)$.

Isto conecta DIRETAMENTE a contagem de 5-cliques com a aritmética de curvas elípticas.

---

## Inventário de Ferramentas no Lab de EC

| Ferramenta | Arquivo | Complexidade | Status |
|-----------|---------|-------------|--------|
| **Schoof puro** | `schoof.js` | $O(\log^5 p)$ por curva | ✅ 1653/1653 |
| **V9 (CM-only)** | `carater_cubico_v9.js` | $O(\sqrt{p})$ por curva | ✅ 99.7% |
| **Eigenvalues de Hecke** | `hecke_ap.js` | $O(\sqrt{p})$ via $4p = L^2 + 27M^2$ | ✅ CM-Z[ω] |
| **Função-L** | `funcao_L.cpp` | Produto de Euler até $10^6$ | ✅ |
| **Ressonador CM** | `conjectura_ressonador.js` | Filtro $(d/q) = +1$ | ✅ 8 discs |

---

## 3 Pontes Concretas

### Ponte 1: Schoof → $c_5$ em tempo $O(p \log^5 p)$

**Atual**: $c_5$ via brute-force requer $O(p^2)$ — para cada $x$, somamos $\chi(z(z-1)(z-x))$ sobre $z \in \mathbb{F}_p$.

**Com Schoof**: Cada $a_x$ pode ser computado em $O(\log^5 p)$ pelo algoritmo de Schoof já implementado em `schoof.js`. Para os $p-2$ valores de $x$:

$$\text{Total} = O(p \cdot \log^5 p)$$

**Ganho**:
| $p$ | Brute-force $O(p^2)$ | Schoof $O(p \log^5 p)$ | Speedup |
|-----|---------------------|----------------------|---------|
| $10^3$ | $10^6$ | $10^4$ | 100× |
| $10^6$ | $10^{12}$ | $10^8$ | 10000× |
| $10^9$ | $10^{18}$ | $10^{12}$ | $10^6$× |

**Implementação**: Adaptar `schoof.js` para a família de Legendre $E_x: Y^2 = z(z-1)(z-x)$ convertida para forma curta $Y^2 = Z^3 + AZ + B$ com $A = -1/3(x^2 - x + 1)$, $B = \ldots$

### Ponte 2: Ressonador CM → Comportamento de $\sum \chi(x) a_x^2$

A **Lei do Ressonador** diz: curvas CM amplificam primos $q$ onde $(d/q) = +1$.

O grafo de Paley É um objeto CM: a adjacência é governada pelo símbolo de Legendre = o caráter de $\mathbb{Z}[i]$.

Na família de Legendre, existem **curvas CM especiais**:

| $x$ | $j(E_x)$ | CM por | $a_x$ em termos de Gauss |
|-----|----------|--------|--------------------------|
| $-1$ | 1728 | $\mathbb{Z}[i]$ | $\pm 2a$ (Gauss: $p = a^2 + b^2$) |
| $2$ | 8000 | $\mathbb{Z}[\sqrt{-2}]$ | $\pm 2c$ (Norma: $p = c^2 + 2d^2$) |
| $1/2$ | 8000 | $\mathbb{Z}[\sqrt{-2}]$ | $\pm 2c$ |

**Verificado**: Para $p = 97$ ($a=9$, $b=4$): $a_{-1} = a_2 = a_{1/2} = 18 = 2 \times 9 = 2a$ ✅

Estes pontos CM contribuem $\chi(x) \cdot (2a)^2 = 4a^2 \cdot \chi(x)$ à soma total — termos DETERMINÍSTICOS que podem ser separados!

### Ponte 3: Função-L Simétrica → Fórmula O(1)

A soma $\sum \chi(x) (a_x^2 - p)$ é o coeficiente $a_p$ da **L-função do quadrado simétrico**:

$$\text{Sym}^2(f) \otimes \chi$$

onde $f = \eta(2\tau)^4$ é a forma modular de peso 2 e nível 4 associada à família de Legendre.

O quadrado simétrico $\text{Sym}^2(f)$ é uma forma de **peso 3** em $\Gamma_0(8)$. Se esta forma tiver CM, seus coeficientes de Fourier têm fórmula fechada em $(a, b, c, d)$.

**Status**: A forma $\text{Sym}^2(\eta(2\tau)^4) \otimes \chi_p$ NÃO tem CM em geral, mas pode ter estrutura explorável via a teoria de Hecke já implementada em `hecke_ap.js`.

---

## Identidades Descobertas

Durante a análise, descobrimos identidades notáveis para a família de Legendre:

| Identidade | Fórmula | Dependência | Status |
|-----------|---------|-------------|--------|
| 1º momento | $\sum a_x = -2$ | CONSTANTE! | ✅ Prova analítica |
| 1º momento torcido | $\sum \chi(x) a_x = -2$ | CONSTANTE! | ✅ 44 primos |
| 2º momento | $\sum a_x^2 = (p-3)(p+1)$ | Polinomial em $p$ | ✅ 44 primos |
| 2º momento torcido | $\sum \chi(x) a_x^2 = ???$ | Não-polinomial | ❓ O mistério |

A constância de $\sum \chi(x) a_x = -2$ é **notável** — os traços de Frobenius são completamente descorrelacionados do símbolo de Legendre no 1º momento!

**Prova** de $\sum a_x = -2$:

$$\sum_{\lambda \neq 0,1} a_\lambda = -\sum_z \sum_\lambda \chi(z(z-1)(z-\lambda))$$

Trocando a ordem e usando $\sum_{\lambda \neq z, z-1} \chi(z - \lambda) = -\chi(z) - \chi(z-1)$:

$$= \sum_{z \neq 0,1} [\chi(z-1) + \chi(z)] = 2\sum_{z \neq 0,1} \chi(z) = 2(-1) = -2 \quad \square$$

---

## Próximos Passos Concretos

### Imediato (1 sessão)

- [ ] **Adaptar `schoof.js`** para a forma Legendre $E_x: Y^2 = z(z-1)(z-x)$
  - Converter para Weierstrass curto: substituição $z \to z + (x+1)/3$
  - Testar para $p = 97, 293, 997$

### Médio prazo (2-3 sessões)

- [ ] **Investigar $\text{Sym}^2(\eta(2\tau)^4)$** — computar coeficientes de Fourier
  - Usar a relação $a_p(\text{Sym}^2 f) = a_p^2 - p$ para formas de nível 1
  - Verificar se a torção por $\chi$ simplifica para Paley
  
- [ ] **Separar contribuições CM** na soma:
  - Os $x$ com $j(E_x) \in \{0, 1728, 8000, \ldots\}$ dão termos exatos
  - Restar a soma sobre curvas genéricas

### Longo prazo

- [ ] **Fórmula fechada para $c_6$**: requer $c_4(\Gamma)$, que envolve somas de 4º momento torcido — provavelmente superfícies abelianas (peso 4+)
- [ ] **Preprint unificado**: "Clique Polynomials of Paley Graphs and Symmetric Power L-functions"

---

## Referências Cruzadas

| Lab Paley | Lab EC | Conexão |
|-----------|--------|---------|
| `c5_frobenius_verify.js` | `schoof.js` | Ambos computam $a(E, \mathbb{F}_p)$ |
| Padrão #5 (15 subsets) | Ressonador CM | Ambos medem $\chi$-torção |
| $\sum \chi(x) a_x^2$ | `hecke_ap.js` | Eigenvalue de Hecke do $\text{Sym}^2$ |
| $c_3 = f(p, u)$ | $4p = L^2 + 27M^2$ | Inteiro Gaussiano vs Eisenstein |
| Edge-transitivity | CM = ação do grupo | Auto-morfismos governa ambos |
