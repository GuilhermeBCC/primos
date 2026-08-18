# Caminhos de Investigação — Contadores Primoriais

> **Baseado em:** 8 pesquisas consolidadas, 16 resultados verificados
> **Data:** 2026-05-09

---

## Visão Geral

```mermaid
graph LR
    A["Contadores<br>Primoriais"] --> B["🔬 C1: Cascata<br>Acelerada"]
    A --> C["🧮 C2: Entropia<br>do Odômetro"]
    A --> D["📐 C3: Geometria<br>dos Gaps"]
    A --> E["⚡ C4: Motor<br>Cascata"]
    A --> F["🔗 C5: Ponte<br>Zeta-Odômetro"]
    A --> G["🎯 C6: Predição<br>Probabilística"]
    
    B --> E
    C --> F
    D --> G
    C --> D
```

---

## C1: Cascata Acelerada — Além do Encolhimento

> **Tipo:** Teórico + Computacional
> **Dificuldade:** ⭐⭐⭐
> **Impacto potencial:** Alto (algoritmo novo)

### Pergunta central
A cascata opera sobre domínio encolhido (W = N/ln ln N). Mas o encolhimento é **passivo** — eliminamos 1/p e seguimos. Existe uma forma de tornar o encolhimento **ativo**, usando a informação acumulada das camadas anteriores para pular posições mortas?

### O que já sabemos
- Cada camada k elimina exatamente 1/p_{k+1} dos restantes
- A identidade telescópica garante convergência
- O bootstrap auto-suficiente fornece todos os intrusos necessários

### O que falta investigar
- **Bitmap cumulativo**: manter um bitmap das posições vivas e iterar SÓ sobre elas
- **CRT batch**: usar o Teorema Chinês do Resto para calcular g₀(spoke, p) para múltiplos primos simultaneamente
- **Interseção de ciclos**: quando dois primos p₁, p₂ matam o mesmo giro, a sobreposição é previsível (lcm(p₁,p₂))

### Primeiros passos
1. Implementar cascata com bitmap compacto (1 bit/posição viva)
2. Medir: quantas posições são realmente visitadas vs total?
3. Comparar com crivo segmentado (SpokeBit) no mesmo range

---

## C2: Entropia do Odômetro — Quanta Informação Falta?

> **Tipo:** Teórico (teoria da informação)
> **Dificuldade:** ⭐⭐
> **Impacto potencial:** Médio (compreensão fundamental)

### Pergunta central
A entropia de Shannon dos primos por volta é ~3.7 bits. À medida que adicionamos mais camadas ao odômetro (c₃, c₄, c₅...), a entropia **diminui**? Existe um nível k onde a entropia cai a zero (previsibilidade total)?

### O que já sabemos
- Na roda 210: média 17.4 primos/volta, σ=3.2, entropia ~3.7 bits
- As tuplas vivas são uniformes (CV=1.6%)
- Cada camada extra remove 1/p da variabilidade

### O que falta investigar
- **Entropia por nível**: medir H(primos/volta) para rodas 6, 30, 210, 2310, 30030
- **Entropia condicional**: H(primo | c₃, c₄) < H(primo | c₃)?
- **Taxa de decaimento**: H decai como 1/ln(P#)? Ou mais rápido?
- **Limite**: quando H < 1 bit, a previsão se torna quase determinística

### Primeiros passos
1. Script que calcula H(primos/volta) para cada roda até 30030
2. Gráfico H vs ln(P#) — procurar lei de decaimento
3. Calcular informação mútua I(cₖ; primo) para cada nível k

---

## C3: Geometria dos Gaps — Ponteiros e Colisões

> **Tipo:** Computacional + Visual
> **Dificuldade:** ⭐⭐
> **Impacto potencial:** Médio-Alto (modelo de gaps)

### Pergunta central
Cada primo p é um "ponteiro" girando no odômetro com ciclo p. Quando múltiplos ponteiros convergem num giro, muitos spokes morrem → gap grande. Podemos **prever a magnitude do gap** pela contagem de ponteiros convergentes?

### O que já sabemos
- Giro 17 (spoke 7): 4 ponteiros convergem → 2/8 sobrevivem (massacre)
- Gaps dentro de cada spoke seguem distribuição ~exponencial
- Autocorrelação lag-1 ≈ -0.03 (gaps se repelem)
- Lemke-Oliver: primos evitam mesmo spoke consecutivamente

### O que falta investigar
- **Contagem de ponteiros por giro**: quantos primos p ≤ √(30g+s) apontam para o giro g?
- **Correlação ponteiros × gap**: mais ponteiros = gap maior?
- **Colisões raras**: quando NENHUM ponteiro aponta → gap = 0 (primo garantido)?
- **Modelo de Poisson**: gaps são Poisson com λ = f(#ponteiros)?

### Primeiros passos
1. Para cada giro g, contar #ponteiros de primos 7..√(30g)
2. Scatter plot: #ponteiros vs tamanho do gap real
3. Fit: gap ~ α × #ponteiros + β
4. Comparar com modelo Hardy-Littlewood

---

## C4: Motor Cascata — Implementação de Performance

> **Tipo:** Computacional (engenharia)
> **Dificuldade:** ⭐⭐⭐⭐
> **Impacto potencial:** Alto (benchmark competitivo)

### Pergunta central
A cascata tem W = Θ(N/ln ln N), melhor que Eratóstenes assintoticamente. Mas na PRÁTICA, para N = 10⁹..10¹¹, ela supera o SpokeBit ou o primesieve?

### O que já sabemos
- SpokeBit V8: 4.78s em 10¹¹ (1.60× do primesieve)
- Cascata faz 23.9% menos testes que trial division
- Pre-sieving por projeção é pesquisa original (KI Motor Primorial)
- Segmentação + cache L1 é crucial para performance

### O que falta investigar
- **Cascata segmentada**: aplicar cascata em blocos de 32KB (cache-friendly)
- **Bitmap AND**: pré-computar bitmap da roda 2310, aplicar AND com cada primo
- **Overhead**: o modInv() tem custo. Pré-computar tabela de g₀ para todos os primos?
- **Crossover**: para qual N a cascata supera Eratóstenes na prática?

### Primeiros passos
1. Implementar cascata em C++ com bitmap compacto
2. Benchmark: cascata vs SpokeBit para N = 10⁶, 10⁸, 10¹⁰
3. Profiling: onde está o bottleneck? (modInv? cache miss? branch?)
4. Se competitivo: integrar com a arquitetura Matrioska existente

### Pré-requisito
- Resultado de C1 (qual a redução real de trabalho?)

---

## C5: Ponte Zeta-Odômetro — Os Zeros Controlam as Voltas?

> **Tipo:** Teórico (análise)
> **Dificuldade:** ⭐⭐⭐⭐⭐
> **Impacto potencial:** Muito Alto (conexão RH)

### Pergunta central
A Tabela 4 é a versão combinatória da ζ(s). Os zeros da zeta controlam as oscilações de π(x). Os contadores são coordenadas da Tabela 4. Logo: **os zeros da zeta se manifestam como padrões nos contadores?**

### O que já sabemos
- ψ(x) = x - Σ x^ρ/ρ (fórmula explícita com zeros)
- 100K zeros reproduzem ψ(x) com erro < 0.3%
- Filtro × Anti-filtro = 1 (cascata × série geom)
- |ψ(x)-x|/√x ≤ 0.457 até 10¹¹ (RH consistente)

### O que falta investigar
- **Densidade por volta + fórmula explícita**: ψ(x) restrita a um spoke mod 30
- **Espectro de Fourier do odômetro**: picos nas frequências Im(ρ)?
- **Desvio acumulado por tupla**: σ(tupla) correlaciona com zeros?
- **Teste**: Se Re(ρ) = 0.5, o CV das tuplas decai como 1/√volta?

### Primeiros passos
1. Calcular ψ(x; 30, s) para cada spoke s separadamente
2. FFT da sequência primo/composto no spoke — procurar frequências Im(ρ₁)
3. Comparar desvio real vs predição com 100K zeros
4. Se picos aparecem: modelo preditivo usando zeros

### Pré-requisito
- Dados de zeros da zeta (já temos 100K da pesquisa ponte_mat_cs)

---

## C6: Predição Probabilística — O Melhor Modelo Possível

> **Tipo:** Computacional (machine learning / estatística)
> **Dificuldade:** ⭐⭐⭐
> **Impacto potencial:** Médio (aplicação prática)

### Pergunta central
Dado um primo P com coordenadas (c₁, c₂, c₃, c₄, ...), qual o **melhor modelo probabilístico** para o gap até o próximo primo?

### O que já sabemos
- Modelo naive (gap=2): MAE = 10.05
- Modelo spoke: MAE = 7.13
- Modelo spoke×c₃: MAE = 7.00 (melhoria marginal)
- Cramér: gap ~ ln²(P), Granville: gap ~ 2e^{-γ} ln²(P)

### O que falta investigar
- **Features ricas**: usar (spoke, c₃, c₄, #ponteiros no giro, gap anterior)
- **Modelo bayesiano**: P(gap=g | features) usando frequências históricas
- **Regressão**: gap ~ f(ln(N), spoke, c₃, lag-1 gap)
- **Benchmark**: qual é o MAE mínimo teórico? (limitado pela entropia C2)

### Primeiros passos
1. Gerar dataset: para cada primo, registrar (spoke, c₃, c₄, gap_anterior, gap)
2. Regressão linear multivariada → MAE
3. Random forest ou XGBoost → MAE
4. Comparar com limite teórico (entropia × gap médio)

### Pré-requisito
- Resultados de C2 (entropia) e C3 (ponteiros) como features

---

## Matriz de Prioridade

| Caminho | Dificuldade | Impacto | Dependências | **Prioridade** |
|---------|-------------|---------|-------------|---------------|
| **C2: Entropia** | ⭐⭐ | Médio | Nenhuma | 🥇 **1º** |
| **C3: Geometria Gaps** | ⭐⭐ | Médio-Alto | Nenhuma | 🥇 **1º** |
| **C1: Cascata Acelerada** | ⭐⭐⭐ | Alto | Nenhuma | 🥈 **2º** |
| **C6: Predição** | ⭐⭐⭐ | Médio | C2, C3 | 🥉 **3º** |
| **C4: Motor Cascata** | ⭐⭐⭐⭐ | Alto | C1 | 4º |
| **C5: Ponte Zeta** | ⭐⭐⭐⭐⭐ | Muito Alto | Todos | 5º |

> [!TIP]
> **Recomendação**: começar por **C2 e C3 em paralelo** — são independentes, rápidas de implementar, e seus resultados alimentam diretamente C6 e C5.
