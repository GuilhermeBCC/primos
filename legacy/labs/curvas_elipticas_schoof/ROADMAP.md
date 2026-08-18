# Tradução: Curvas Elípticas para a Estrutura dos Primos

## 1. O Problema Fundamental
Nesta pesquisa, lidaremos **estritamente com números inteiros**, descartando curvas sobre os racionais ($\mathbb{Q}$) e focando exclusivamente em **Corpos Finitos $\mathbb{F}_p$** (matemática modular sobre o primo $p$). Esta é a mesma fundação rígida e discreta utilizada pela criptografia do Bitcoin (a curva secp256k1: $y^2 \equiv x^3 + 7 \pmod p$).

O objetivo desta nova frente de pesquisa é construir um **dicionário** (uma "tradução") entre o comportamento puramente multiplicativo/modular das Curvas Elípticas em $\mathbb{F}_p$ e o comportamento subjacente das Bacias Primoriais que geram os primos.

Como os primos são o pilar fundamental (os blocos de construção multiplicativos e aditivos modulares), a geometria das curvas elípticas deve ser, em última análise, um "eco" macroscópico da distribuição e das propriedades de congruência dos próprios primos.

## 2. Pontos de Contato (O Dicionário Inicial)

### A. Teorema de Hasse e o Defeito $a_p$
Para uma curva elíptica $E$ definida sobre $\mathbb{F}_p$ (os inteiros módulo um primo $p$), o número de pontos $N_p$ na curva é dado por:
$$ N_p = p + 1 - a_p $$
onde $a_p$ é o "rastro de Frobenius" (trace of Frobenius). O Teorema de Hasse limita este valor: $|a_p| \le 2\sqrt{p}$.
*   **Visão Primorial**: O valor $a_p$ mede o "desvio" ou "erro" da uniformidade perfeita (que seria $p+1$). Esse desvio é uma função intrínseca da classe de congruência de $p$ módulo os coeficientes da curva? Como a distribuição dos resíduos quadráticos (base da Bacia Primorial) modula $a_p$?

### B. Distribuição de Sato-Tate
A conjectura de Sato-Tate (agora provada para curvas sem multiplicação complexa) dita que o ângulo $\theta_p$, definido por $a_p = 2\sqrt{p}\cos(\theta_p)$, distribui-se de forma previsível (proporcional a $\sin^2(\theta)$) conforme $p \to \infty$.
*   **Visão Primorial**: Assim como a distribuição de zeros de Riemann segue matrizes aleatórias (GUE) e os saltos primos seguem distribuições de Poisson/Cramér, o comportamento de $a_p$ reflete uma interferência de onda pseudo-aleatória ditada pelas restrições modulares superpostas.

### C. Funções-L de Curvas Elípticas e Produto de Euler
A Função-L de uma curva elíptica junta todos os dados locais ($a_p$) em um único objeto analítico:
$$ L(E, s) = \prod_{p| \Delta} (\dots) \prod_{p \nmid \Delta} \frac{1}{1 - a_p p^{-s} + p^{1-2s}} $$
*   **Visão Primorial**: Isso é o análogo direto da Função Zeta de Riemann, mas os "pesos" dependem de $a_p$. As técnicas de reconstrução espectral e "Termômetro Espectral" (usadas em `teoria_rh`) podem ser adaptadas para $L(E, s)$ para observar a criticalidade.

### D. Multiplicação Complexa (CM) e Geração de Primos
Para curvas com CM, o valor de $a_p$ e o comportamento de fatoração de primos em corpos quadráticos imaginários fornecem fórmulas determinísticas.
*   **Visão Primorial**: Curvas CM formam uma ponte perfeita com as formas quadráticas bidimensionais (como $x^2 + ny^2 = p$) e as "Rodas Quadráticas" já mapeadas no motor primorial.

## 3. Plano de Ação & Experimentos Computacionais

1.  **Laboratório de Curvas $E(\mathbb{F}_p)$**: 
    *   Criar um programa em C++/JS que tome uma curva $E: y^2 = x^3 + Ax + B$ e um limite primorial $P_k$ e calcule os valores de $a_p$ para todos os primos até $10^7$.
2.  **Correlação Primorial do Defeito $a_p$**:
    *   Mapear se existe uma relação de ressonância entre as Bacias Primoriais (mod $30$, $210$, $2310$) e os valores ou sinais de $a_p$.
3.  **Densidade de Anomalias**:
    *   Assim como estudamos primos gêmeos e hiatos (gaps), estudar primos anômalos (onde $a_p = 1$, curvas anômalas de Mazur) em relação à cascata multiplicativa.
4.  **Reconstrução Espectral de $L(E, s)$**:
    *   Verificar se a técnica de aproximação $\beta \to 1.0$ e termômetro espectral $M_2(\theta)$ detecta a localização dos zeros não-triviais de $L(E, s)$ (cujo zero em $s=1$ governa o rank na Conjectura de Birch e Swinnerton-Dyer).

## 4. Estrutura do Diretório

- `teoria/`: Formulações matemáticas que traduzem $a_p$ em vetores booleanos/primoriais.
- `dados/`: Datasets de $a_p$ para as curvas elípticas de menor condutor (ex: Curva 11a1).
- `scripts/`: Código de extração e análise.

## 5. Milestones Alcançados (Maio 2026)

| # | Milestone | Data | Status |
|---|-----------|------|--------|
| M1 | Bifurcação mod 3 e decomposição Eisenstein | Mai 10-12 | ✅ |
| M2 | Motor V9 — a_p sem point counting O(√p) | Mai 12-13 | ✅ |
| M3 | Lei do Ressonador CM — 8 discriminantes | Mai 13-15 | ✅ |
| M4 | Schoof puro O(log⁵ p) em JavaScript | Mai 16-18 | ✅ |
| M5 | Schoof C++ nativo 128-bit (p < 10¹⁰) | Mai 18-19 | ✅ |
| M6 | Schoof Python 256-bit — secp256k1 em 6h | Mai 20-21 | ✅ |
| M7 | Schoof + FLINT (FFT) — secp256k1 em 8min | Mai 21-22 | ✅ |
| M8 | Bug fix ψ₄ para curvas a≠0 | Mai 22 | ✅ |
| M9 | Classificação Elkies/Atkin para j=0 | Mai 23 | ✅ |
| **M10** | **SEA + CM Kernel — secp256k1 em 265s** | **Mai 23** | **✅** |
| **M11** | **SEA v2 Elkies-Only — secp256k1 em 10.5s** | **Mai 24** | **✅** |
| **M12** | **BSGS t-search — 93% reducao (3.5s→0.23s)** | **Mai 24** | **✅** |
| **M13** | **Modular div poly — eliminou 2.78s build** | **Mai 24** | **✅** |
| **FINAL** | **SEA v3 — secp256k1 em 7.18s (3009x speedup)** | **Mai 24** | **✅ 🏆** |

## 6. Próximos Milestones

| # | Milestone | Estimativa | Prioridade |
|---|-----------|-----------|------------|
| M14 | Publicação acadêmica (preprint) | 1 semana | Alta |
| M15 | Multi-thread Frobenius (parallelizar primos) | 2 dias | Média |
| M16 | Curvas j=1728 (disc -4) — generalizar CM kernel | 3 dias | Baixa |
