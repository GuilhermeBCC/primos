# A Cascata Primorial

> **Crivo Construtivo por Classificação Modular Hierárquica**
> Documentação — 2026-04-26

---

## 1. Origem: A Árvore Primorial

### 1.1. Construção

A Árvore Primorial é construída a partir dos primos conhecidos via redução modular:

```
Para cada primo p > 3:
  1. Encontrar o menor primorial P# > p
  2. Calcular o pai: parent = p mod P#
  3. Conectar p → parent na árvore
  4. Se parent > 3 e ainda não processado, repetir para parent
```

O resultado é uma árvore hierárquica onde cada primo pertence a um **spoke** (raio) do primorial.

### 1.2. O Fenômeno Observado

Ao analisar os compostos que aparecem na árvore, descobriu-se que a árvore funciona como um **filtro natural**: ela contém dramaticamente menos compostos que o vazio primorial bruto.

| Limite X | Compostos no vazio | Compostos na árvore | Redução |
|----------|-------------------|---------------------|---------|
| 1000     | 100               | 5                   | **95%** |
| 50000    | ~4500             | 145 (até 2310)      | ~97%    |

---

## 2. A Regra dos Spokes Mortos

### 2.1. Definição

Um **spoke** $S = P\# \cdot n + c$ é uma progressão aritmética definida por um resíduo $c$ módulo $P\#$.

- **Spoke vivo**: $\gcd(P\#, c) = 1$ → contém infinitos primos (Teorema de Dirichlet)
- **Spoke morto**: $\gcd(P\#, c) > 1$ → **nenhum** membro é primo (todo membro é divisível por $\gcd(P\#, c)$)

### 2.2. O Filtro Emergente

No nível $P_k\#$ da árvore, a conexão com o pai usa a base $P_{k+1}\# = P_k\# \times P_{k+1}$.

Se $P_{k+1} \mid c$, então:

$$P_{k+1}\# \cdot n + c \equiv 0 \cdot n + 0 \equiv 0 \pmod{P_{k+1}}$$

Todo membro do spoke é divisível por $P_{k+1}$. Nenhum primo cai neste spoke. **O nó $c$ nunca é criado na árvore.**

### 2.3. A Prova

> **Teorema (Filtro Emergente):** No nível $P_k\#$ da árvore primorial, um composto $c$ do vazio aparece como nó se e somente se todos os seus fatores primos são $\geq P_{k+2}$.

**Prova:**

($\Rightarrow$) Se $c$ aparece na árvore, existe um primo $p$ tal que $p \equiv c \pmod{P_{k+1}\#}$. Se $P_{k+1} \mid c$, então $P_{k+1} \mid p$, contradição ($p$ é primo e $p > P_{k+1}$). Logo $P_{k+1} \nmid c$. Como $c$ já é coprimo a $P_k\#$ (está no vazio), $c$ é coprimo a $P_{k+1}\#$. Portanto, todo fator primo de $c$ é $\geq P_{k+2}$.

($\Leftarrow$) Se todos os fatores de $c$ são $\geq P_{k+2}$, então $\gcd(P_{k+1}\#, c) = 1$. Pelo Teorema de Dirichlet, a progressão $P_{k+1}\# \cdot n + c$ contém infinitos primos. Para $X$ suficientemente grande, pelo menos um desses primos é $\leq X$, e o nó $c$ é criado. $\blacksquare$

### 2.4. Verificação Experimental

| Nível | Base $P\#$ | Assassino $P_{k+1}$ | Compostos ausentes | Todos têm fator $P_{k+1}$? |
|-------|-----------|---------------------|-------------------|---------------------------|
| Base 30 | $2 \times 3 \times 5$ | **7** | 49, 77, 91, 119, 133, 161, 203 | ✅ 100% (7/7) |
| Base 210 | $2 \times 3 \times 5 \times 7$ | **11** | 43 compostos | ✅ 100% (43/43) |

**Zero exceções em ambos os níveis.**

---

## 3. A Cascata de Eliminação

### 3.1. A Cascata Universal

O filtro não opera apenas uma vez — ele se aplica **em cada nível** da árvore:

| Profundidade | Base $P\#$ | Assassino | Compostos sobrevivem com fatores $\geq$ | Menor composto |
|-------------|-----------|-----------|-------|------|
| 1 | 2 | 3 | 5 | $5^2 = 25$ |
| 2 | 6 | 5 | 7 | $7^2 = 49$ |
| 3 | 30 | 7 | 11 | $11^2 = 121$ |
| 4 | 210 | 11 | 13 | $13^2 = 169$ |
| 5 | 2310 | 13 | 17 | $17^2 = 289$ |
| 6 | 30030 | 17 | 19 | $19^2 = 361$ |

### 3.2. Convergência a Zero Compostos

A cada nível $j$ da cascata, o primo $P_{k+j}$ é eliminado. O menor composto possível sobe para $P_{k+j+1}^2$.

Quando $P_{k+j+1}^2 > P_{k+1}\#$ (o tamanho do domínio), **nenhum composto cabe** no domínio. Todos os nós restantes são primos.

**Exemplo — Domínio 210 ($P_4\#$):**

```
Vazio: 55 números = 43 primos + 12 compostos

Nível 1: assassino=7  → elimina [49,77,91,119,133,161,203]  (7 compostos)
         Restam: 5 compostos [121, 143, 169, 187, 209]

Nível 2: assassino=11 → elimina [121, 143, 187, 209]        (4 compostos)
         Restam: 1 composto [169]

Nível 3: assassino=13 → elimina [169]                        (1 composto)
         Restam: 0 compostos
         Próximo min.fator = 17, e 17² = 289 > 210 ✅

Resultado: TODOS os 12 compostos eliminados em 3 níveis.
           Restam apenas os 43 primos.
```

### 3.3. Níveis Necessários por Domínio

| Domínio $N$ | $\sqrt{N}$ | Intrusos | Cascata | Último nível |
|-----------|---------|----------|---------|--------------|
| 6 | 2 | 0 | 1 nível | $5^2 = 25 > 6$ ✅ |
| 30 | 5 | 1 | 1 nível | $7^2 = 49 > 30$ ✅ |
| 210 | 14 | 3 | 3 níveis | $17^2 = 289 > 210$ ✅ |
| 2310 | 48 | 11 | 11 níveis | $53^2 = 2809 > 2310$ ✅ |
| 30030 | 173 | 35 | 35 níveis | $179^2 > 30030$ ✅ |
| 9.699.690 | 3114 | 436 | 436 níveis | $3119^2 > 9.7M$ ✅ |

O número de níveis é exatamente $\pi(\sqrt{N}) - k$ (a contagem de intrusos).

---

## 4. A Diferença Fundamental: Eratóstenes vs Cascata

### 4.1. Comparação Estrutural

| Aspecto | Crivo de Eratóstenes | Cascata Primorial |
|---------|---------------------|-------------------|
| **Direção** | Top-down: começa com $N$ números, risca compostos | Bottom-up: constrói relações via módulo |
| **Ação** | **Explícita**: percorre múltiplos e marca | **Implícita**: spokes mortos nunca nascem |
| **Eliminação** | Individual (um número por vez) | **Por classe** (spoke inteiro morre de uma vez) |
| **Revela** | Quais números são primos | **Por que** são primos (genealogia modular) |
| **Base de dados** | Todos os $N$ números | Apenas $\varphi(P_k\#)$ candidatos (~18% de $N$) |

### 4.2. A Chave: O Encolhimento Progressivo

Em Eratóstenes, cada nível de eliminação (primo $p$) percorre $\lfloor N/p \rfloor$ posições — sempre sobre a base fixa $N$.

Na cascata, cada nível trabalha sobre um conjunto que **encolhe**:

$$C_j = C_{j-1} \times \left(1 - \frac{1}{p_j}\right)$$

O nível $j$ percorre apenas $\lfloor C_j / p_j \rfloor$ posições. Exemplo para domínio $P_6\# = 30030$:

| Nível | Primo | Sem encolhimento | Com encolhimento | Economia |
|-------|-------|-------------------|-------------------|----------|
| 1 | 13 | 480 | 480 | 0% |
| 5 | 29 | 215 | 169 | 21% |
| 10 | 47 | 132 | 90 | 32% |
| 20 | 97 | 64 | 37 | 42% |
| 35 | 173 | 36 | 18 | **50%** |

O último nível trabalha sobre **metade** dos candidatos que Eratóstenes teria.

---

## 5. Análise Assintótica

### 5.1. A Identidade Telescópica

O trabalho total da cascata é:

$$W_C = \varphi(P_k\#) \times \sum_{j=k+1}^{J} \frac{1}{p_j} \prod_{i=k+1}^{j-1}\left(1 - \frac{1}{p_i}\right)$$

Pela **identidade telescópica** (demonstrável por indução):

$$\sum_{j} \frac{1}{p_j} \prod_{i<j}\left(1 - \frac{1}{p_i}\right) = 1 - \prod_{j}\left(1 - \frac{1}{p_j}\right)$$

Verificação numérica com intrusos $\{7, 11, 13\}$:
- Lado esquerdo: $\frac{1}{7} + \frac{6}{7} \cdot \frac{1}{11} + \frac{6}{7} \cdot \frac{10}{11} \cdot \frac{1}{13} = 0.280719$
- Lado direito: $1 - \frac{6}{7} \cdot \frac{10}{11} \cdot \frac{12}{13} = 0.280719$ ✅

### 5.2. Aplicação do 3° Teorema de Mertens

O produto dos intrusos é:

$$\prod_{p=P_{k+1}}^{\sqrt{N}}\left(1 - \frac{1}{p}\right) = \frac{\prod_{p \leq \sqrt{N}}(1-1/p)}{\prod_{p \leq P_k}(1-1/p)} \approx \frac{e^{-\gamma}/\ln(\sqrt{N})}{e^{-\gamma}/\ln(P_k)} = \frac{2\ln(P_k)}{\ln(N)}$$

Como $\ln(P_k) \sim \ln(\ln(N)) \ll \ln(N)$, este produto $\to 0$.

Portanto: $1 - \prod \to 1$, e:

$$W_C \approx \varphi(P_k\#) \approx N \cdot \frac{e^{-\gamma}}{\ln(P_k)} \approx \frac{N \cdot e^{-\gamma}}{\ln(\ln(N))}$$

### 5.3. Classes Assintóticas

$$\boxed{W_{\text{Eratóstenes}} = \Theta(N \cdot \ln(\ln(N)))}$$

$$\boxed{W_{\text{Cascata}} = \Theta\!\left(\frac{N}{\ln(\ln(N))}\right)}$$

$$\text{Razão} = \Theta\!\left((\ln(\ln(N)))^2\right) \to \infty$$

### 5.4. Verificação Numérica

| $k$ | Domínio $N$ | $W_C/N$ | $W_E/N$ | Ganho | $W_C/N \cdot \ln\ln N$ |
|---|---|---|---|---|---|
| 4 | 2.310 | 0.0899 | 1.66 | 18.5× | 0.184 |
| 7 | 9.699.690 | 0.1109 | 2.35 | 21.2× | 0.308 |
| 10 | 200.560.490.130 | 0.1148 | 2.83 | 24.6× | 0.374 |
| 14 | $6.15 \times 10^{17}$ | **0.0989** | 2.84 | **28.7×** | 0.367 |

**Ops/N está decrescendo**: 0.1148 → 0.0989. O limite assintótico é **zero**.

O produto $W_C/N \times \ln(\ln(N))$ converge para $\sim 0.37$, confirmando:

$$W_C \approx \frac{0.37 \cdot N}{\ln(\ln(N))}$$

### 5.5. Significado

| Fato | Implicação |
|------|-----------|
| $W_E/N \to \infty$ | Eratóstenes faz **mais trabalho por número** conforme $N$ cresce |
| $W_C/N \to 0$ | A cascata faz **menos trabalho por número** conforme $N$ cresce |
| Razão $\to \infty$ | A vantagem da cascata **nunca para de crescer** |

Para valores práticos:

| $N$ | $\ln(\ln(N))$ | Ganho estimado |
|-----|-------------|---------------|
| $10^9$ | 3.03 | ~20× |
| $10^{100}$ | 5.44 | ~59× |
| $10^{1000}$ | 7.74 | ~120× |

---

## 6. Propriedades Adicionais

### 6.1. Compostos como Semi-primos

Para limites práticos, os compostos da árvore são predominantemente **semi-primos** ($p \times q$). O primeiro tri-primo ($p^3$) aparece tardiamente:

| Nível | Menor tri-primo viável | Valor | Aparece com $X \geq$ |
|-------|----------------------|-------|---------------------|
| Base 210 | $13^3$ | 2197 | 4507 |
| Base 2310 | $17^3$ | 4913 | — |

Motivo: no nível $P_k\#$, um tri-primo requer $P_{k+2}^3 < P_{k+1}\#$, o que só ocorre para $k$ suficientemente grande.

### 6.2. Nenhum Composto é Folha

Propriedade universal: **todo composto na árvore tem pelo menos um filho primo**.

Isso é tautológico: um composto $c$ só aparece na árvore porque algum primo $p$ caiu no spoke $P\# \cdot n + c$. Esse primo é, por definição, um filho de $c$.

### 6.3. A Árvore "Vê o Futuro"

Os compostos do nível $P_k\#$ na árvore são **exatamente** os compostos do vazio do nível $P_{k+1}\#$ que cabem no domínio atual. A árvore, sem "saber" que $P_{k+1}$ é primo, automaticamente exclui seus múltiplos.

---

## 7. Relação com Outras Estruturas

### 7.1. Tabela 4 (DNA Primorial)

A árvore e a Tabela 4 são **representações duais** da mesma decomposição:

| | Tabela 4 | Árvore |
|---|---|---|
| Mostra | **Coeficientes** da decomposição | **Restos acumulados** (caminho) |
| Exemplo (47) | $1 \times 30 + 2 \times 6 + 2 \times 2 + 1$ | Caminho $1 \to 5 \to 17 \to 47$ |
| Perspectiva | Analítica (coordenadas) | Genealógica (famílias) |

### 7.2. Wheel Sieve (Pritchard, 1981)

O wheel sieve pré-filtra candidatos usando coprimalidade primorial, mas:
- Opera como crivo linear, não constrói árvore
- Não analisa spokes vivos/mortos como propriedade algébrica
- Não demonstra a cascata auto-eliminante
- Não revela a hierarquia de famílias entre primos

### 7.3. Sieve of Atkin

Usa formas quadráticas em vez de divisibilidade. Alcança $O(N / \log\log N)$ — a mesma classe assintótica que a cascata, embora por caminho completamente diferente.

---

## 8. Resumo

A Cascata Primorial é um método de classificação de primos que emerge da estrutura modular hierárquica dos primorrais. Suas características definidoras:

1. **Eliminação por ausência**: compostos não são riscados — seus spokes são algebricamente mortos, e os nós nunca nascem.

2. **Cascata automática**: cada nível da hierarquia elimina o próximo primo intruso, sem ação explícita.

3. **Encolhimento progressivo**: o conjunto de candidatos diminui a cada nível, reduzindo o custo acumulado.

4. **Classe assintótica $\Theta(N / \ln\ln N)$**: demonstrada via identidade telescópica + 3° Teorema de Mertens. Separação de $(\ln\ln N)^2$ em relação a Eratóstenes.

5. **Estrutura genealógica**: revela não apenas quais números são primos, mas a que família/spoke pertencem e como se relacionam entre si.

---

## Referências Internas

- **Scripts de verificação**: `obsidian/brain/analise_lixo_arvore.js`, `analise_padrao_compostos.js`, `analise_filtro_emergente.js`, `analise_convergencia.js`
- **Teoria do Vazio**: `obsidian/brain/estudos/teoria_do_vazio.md`
- **Domínios Primoriais**: `obsidian/brain/teorias/descobertas/dominios_primoriais_2.md`
- **Implementação**: `public/app.js` — funções `preencherArvoreMatrioskas`, `renderizarNoArvoreFormula`
